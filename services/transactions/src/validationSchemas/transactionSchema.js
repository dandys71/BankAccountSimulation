import { z } from 'zod';

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Formát musí být YYYY-MM-DD');
const pageNumber = z.coerce.number().int().positive().default(1);
const pageSizeNumber = z.coerce.number().int().positive().max(200).default(50);

// Validace pro jednorázová platba/převod [POST]
export const createTransactionBodySchema = z.object({
    fromAccountId: z.string().min(1, 'Odesílající účet je povinný'),
    toAccountNumber: z
        .string()
        .regex(
            /^\d{6,17}\/\d{4}$/,
            'Číslo účtu musí být ve formátu 6–17 číslic / 4 číslice kódu banky'
        ),
    amount: z.number().positive('Částka musí být kladné číslo'),
    currency: z.string().length(3).default('CZK'),
    vs: z.string().optional(),
    ks: z.string().optional(),
    ss: z.string().optional(),
    note: z.string().optional(),
    comment: z.string().optional(),
    scheduleAt: z.string().min(1).optional(),
    executeImmediately: z.boolean().optional()
});

// Validace pro převod mezi vlastními účty [POST]
export const createInternalTransferBodySchema = z.object({
    fromAccountId: z.string().min(1, 'Zdrojový účet je povinný'),
    toAccountId: z.string().min(1, 'Cílový účet je povinný'),
    amount: z.number().positive('Částka musí být kladné číslo'),
    currency: z.string().length(3).default('CZK'),
    note: z.string().optional()
});

// Validace pro získání detailu transakce [GET]
export const getTransactionByIdSchema = z.object({
    transactionId: z.string().min(1, 'ID transakce je povinné')
});

// Validace pro výpis transakcí (filtry v URL) [GET]
export const listTransactionsSchema = z.object({
    accountId: z.string().optional(),
    institutionId: z.string().optional(),
    userId: z.string().optional(),
    dateFrom: dateString.optional(),
    dateTo: dateString.optional(),
    page: pageNumber,
    pageSize: pageSizeNumber
});

// Validace pro vrácení platby (Refund) [POST]
export const refundTransactionSchema = z.object({
    transactionId: z.string().min(1, 'ID transakce pro refund je povinné'),
    note: z.string().optional()
});

// Validace pro generování výpisů za období [POST]
export const generateStatementSchema = z.object({
    accountId: z.string().min(1, 'ID účtu je povinné'),
    dateFrom: dateString,
    dateTo: dateString,
    format: z.enum(['PDF', 'CSV']).default('PDF')
});

// OpenAPI: accountId je optional
export const getPendingTransactionsSchema = z.object({
    accountId: z.string().optional()
});

// Validace pro zrušení naplánované/čekající platby [POST]
export const cancelPendingSchema = z.object({
    transactionId: z.string().min(1, 'ID transakce je povinné pro zrušení')
});
