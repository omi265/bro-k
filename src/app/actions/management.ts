"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addBucket(formData: FormData) {
  const name = formData.get("name") as string;
  const budget = parseFloat(formData.get("budget") as string);

  if (!name || isNaN(budget)) {
    throw new Error("Missing required fields");
  }

  await prisma.bucket.create({
    data: {
      name,
      budget,
    },
  });

  revalidatePath("/buckets");
  revalidatePath("/");
}

export async function addAccount(formData: FormData) {
  const name = formData.get("name") as string;
  const type = formData.get("type") as any;
  const balance = parseFloat(formData.get("balance") as string);

  if (!name || !type || isNaN(balance)) {
    throw new Error("Missing required fields");
  }

  await prisma.account.create({
    data: {
      name,
      type,
      balance,
    },
  });

  revalidatePath("/");
}
