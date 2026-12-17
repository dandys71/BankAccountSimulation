import * as schemas from '../validationSchemas/transactionSchema.js';
import * as transactionService from '../services/transactionsService.js';

function validationError(res, error) {
    return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: error.errors
    });
}

//[POST]createTransaction
export const createTransaction = async (req, res, next) => {
    try {
        const validation = schemas.createTransactionBodySchema.safeParse(req.body);
        if (!validation.success) return validationError(res, validation.error);

        const result = await transactionService.createTransaction(validation.data);
        res.status(201).json(result);
    } catch (error) {
        next(error);
    }
};

//[POST]createInternalTransfer
export const createInternalTransfer = async (req, res, next) => {
    try {
        const validation = schemas.createInternalTransferBodySchema.safeParse(req.body);
        if (!validation.success) return validationError(res, validation.error);

        if (validation.data.fromAccountId === validation.data.toAccountId) {
            return res.status(400).json({
                code: 'SAME_ACCOUNT',
                message: 'Nelze poslat peníze na stejný účet.'
            });
        }

        const result = await transactionService.createInternalTransfer(validation.data);
        res.status(201).json(result);
    } catch (error) {
        next(error);
    }
};

//[GET]getTransactionById
export const getTransactionById = async (req, res, next) => {
    try {
        const validation = schemas.getTransactionByIdSchema.safeParse(req.query);
        if (!validation.success) return validationError(res, validation.error);

        const result = await transactionService.getTransactionById(validation.data.transactionId);
        if (!result) {
            return res.status(404).json({ code: 'NOT_FOUND', message: 'Transaction not found' });
        }
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

//[GET]listTransactions
export const listTransactions = async (req, res, next) => {
    try {
        const validation = schemas.listTransactionsSchema.safeParse(req.query);
        if (!validation.success) return validationError(res, validation.error);

        const result = await transactionService.listTransactions(validation.data);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

//[POST]refundTransaction
export const refundTransaction = async (req, res, next) => {
    try {
        const validation = schemas.refundTransactionSchema.safeParse(req.body);
        if (!validation.success) return validationError(res, validation.error);

        const result = await transactionService.refundTransaction(
            validation.data.transactionId,
            validation.data.note
        );
        if (!result) {
            return res.status(404).json({ code: 'NOT_FOUND', message: 'Transaction not found' });
        }
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

//[POST]generateStatement
export const generateStatement = async (req, res, next) => {
    try {
        const validation = schemas.generateStatementSchema.safeParse(req.body);
        if (!validation.success) return validationError(res, validation.error);

        const result = await transactionService.generateStatement(validation.data);
        res.status(201).json(result);
    } catch (error) {
        next(error);
    }
};

//[GET]getPending
export const getPending = async (req, res, next) => {
    try {
        const validation = schemas.getPendingTransactionsSchema.safeParse(req.query);
        if (!validation.success) return validationError(res, validation.error);

        const items = await transactionService.getPendingTransactions(validation.data.accountId);
        res.status(200).json({ items, total: items.length });
    } catch (error) {
        next(error);
    }
};

//[POST]cancelPending
export const cancelPending = async (req, res, next) => {
    try {
        const validation = schemas.cancelPendingSchema.safeParse(req.body);
        if (!validation.success) return validationError(res, validation.error);

        const result = await transactionService.cancelPending(validation.data.transactionId);
        if (!result) {
            return res.status(404).json({ code: 'NOT_FOUND', message: 'Transaction not found' });
        }
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};
