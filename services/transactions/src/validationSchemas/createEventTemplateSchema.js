import { z } from 'zod';

export const triggerEventSchema = z.object({
    institutionId: z.string().min(1).optional(),
    accountId: z.string().min(1).optional(),
    seed: z.coerce.number().int().optional().default(0)
});

export const previewNextWindowSchema = z.object({
    institutionId: z.string().min(1).optional(),
    accountId: z.string().min(1).optional(),
    windowDays: z.coerce.number().int().positive('windowDays musí být kladné celé číslo')
});

export const listEventsSchema = z.object({
    accountId: z.string().optional(),
    institutionId: z.string().optional(),
    dateFrom: z.string().optional(),
    dateTo: z.string().optional()
});

export const pauseEventsSchema = z.object({}).optional();

export const resumeEventsSchema = z.object({}).optional();
