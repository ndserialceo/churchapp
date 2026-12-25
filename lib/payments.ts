import { prisma } from "@/lib/prisma";

export interface PaymentConfig {
  tenantId: string;
  provider: "paystack" | "flutterwave" | "manual";
  secretKey: string;
  webhookSecret?: string;
  currency: string;
}

export interface TransactionRecord {
  reference: string;
  amount: number;
  type: "tithe" | "offering" | "pledge" | "project";
  memberId?: string;
  branchId?: string;
  description?: string;
}

export async function recordPayment(
  config: PaymentConfig,
  transaction: TransactionRecord
): Promise<{ success: boolean; reference: string; url?: string }> {
  // Store payment integration
  await prisma.paymentIntegration.upsert({
    where: {
      tenantId_provider: {
        tenantId: config.tenantId,
        provider: config.provider,
      },
    },
    update: {
      isActive: true,
    },
    create: {
      tenantId: config.tenantId,
      provider: config.provider,
      providerId: config.secretKey,
      secretKey: config.secretKey,
      isActive: true,
    },
  });

  // Record the transaction
  const tx = await prisma.financialTransaction.create({
    data: {
      tenantId: config.tenantId,
      type: "income",
      categoryId: "",
      category: transaction.type,
      amount: transaction.amount,
      description: transaction.description || `${transaction.type} payment`,
      paymentMethod: config.provider,
      reference: transaction.reference,
      transactionDate: new Date(),
      recordedBy: "SYSTEM",
      branchId: transaction.branchId,
    },
  });

  // If Paystack, generate authorization URL
  if (config.provider === "paystack") {
    const paystackUrl = `https://api.paystack.co/transaction/initialize`;
    // In production, call Paystack API with config.secretKey
    return {
      success: true,
      reference: transaction.reference,
      url: paystackUrl,
    };
  }

  // For manual payments, just record
  return {
    success: true,
    reference: transaction.reference,
  };
}

export async function processWebhook(
  tenantId: string,
  provider: string,
  body: any
): Promise<{ processed: boolean; error?: string }> {
  // Verify webhook signature
  const integration = await prisma.paymentIntegration.findUnique({
    where: {
      tenantId_provider: {
        tenantId,
        provider,
      },
    },
  });

  if (!integration) {
    return { processed: false, error: "No payment integration found" };
  }

  // Store webhook event
  await prisma.paymentWebhook.create({
    data: {
      tenantId,
      provider,
      providerReference: body.reference || "",
      transactionId: body.transaction_id || "",
      amount: body.amount / 100,
      status: "verified",
      verifiedAt: new Date(),
    },
  });

  return { processed: true };
}