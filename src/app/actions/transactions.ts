"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addTransaction(formData: FormData) {
  const description = formData.get("description") as string;
  const amount = parseFloat(formData.get("amount") as string);
  const accountId = formData.get("accountId") as string;
  const bucketId = (formData.get("bucketId") as string) || null;
  const dateStr = formData.get("date") as string;
  const date = dateStr ? new Date(dateStr) : new Date();

  if (!description || isNaN(amount) || !accountId) {
    throw new Error("Missing required fields");
  }

  await prisma.transaction.create({
    data: {
      description,
      amount,
      accountId,
      bucketId,
      date,
    },
  });

  // Update account balance
  await prisma.account.update({
    where: { id: accountId },
    data: {
      balance: {
        increment: amount,
      },
    },
  });

  revalidatePath("/");
}
