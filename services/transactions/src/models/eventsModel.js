import crypto from 'crypto';

let eventsPaused = false;
const eventsLog = [];

export const createTriggeredEventObject = (data = {}) => {
    if (eventsPaused) {
        const err = new Error('Events generation is paused');
        err.statusCode = 409;
        err.code = 'EVENTS_PAUSED';
        throw err;
    }

    const event = {
        eventId: crypto.randomUUID(),
        templateId: 'random-event-01',
        accountId: data.accountId || 'acc-demo',
        institutionId: data.institutionId || null,
        happenedAt: new Date().toISOString(),
        amount: 500,
        currency: 'CZK',
        note: 'Náhodná událost ze simulace'
    };

    const transaction = {
        transactionId: crypto.randomUUID(),
        accountId: data.accountId || 'acc-demo',
        counterpartyAccount: 'CZ990000000012345678',
        amount: 500,
        currency: 'CZK',
        direction: 'income',
        status: 'pending',
        vs: '123456',
        ks: '0308',
        ss: '',
        note: 'Platba z náhodné události',
        createdAt: new Date().toISOString(),
        postedAt: new Date().toISOString()
    };

    eventsLog.push(event);

    return { event, transaction };
};

export const createPreviewWindowObject = (data = {}) => {
    const windowDays = data.windowDays || 30;
    return {
        windowDays,
        institutionId: data.institutionId || null,
        accountId: data.accountId || null,
        items: [
            {
                templateId: 'interest-payout',
                probability: 0.95,
                expectedAmount: 150.5
            },
            {
                templateId: 'account-fee',
                probability: 1.0,
                expectedAmount: -20.0
            }
        ]
    };
};

export const createEventsListObject = (filters = {}) => {
    let items = eventsLog.length
        ? [...eventsLog]
        : [
            {
                eventId: crypto.randomUUID(),
                templateId: 'periodic-fee-2026',
                accountId: filters.accountId || 'acc-123456',
                happenedAt: new Date().toISOString(),
                amount: -50,
                currency: 'CZK',
                note: 'Měsíční poplatek za vedení účtu'
            },
            {
                eventId: crypto.randomUUID(),
                templateId: 'interest-deposit',
                accountId: filters.accountId || 'acc-123456',
                happenedAt: new Date().toISOString(),
                amount: 12.5,
                currency: 'CZK',
                note: 'Připsání úroku'
            }
        ];

    if (filters.accountId) {
        items = items.filter((e) => e.accountId === filters.accountId);
    }
    if (filters.institutionId) {
        items = items.filter((e) => !e.institutionId || e.institutionId === filters.institutionId);
    }
    if (filters.dateFrom) {
        const from = new Date(filters.dateFrom);
        items = items.filter((e) => new Date(e.happenedAt) >= from);
    }
    if (filters.dateTo) {
        const to = new Date(`${filters.dateTo}T23:59:59.999Z`);
        items = items.filter((e) => new Date(e.happenedAt) <= to);
    }

    return items;
};

export const createPauseEventsObject = () => {
    eventsPaused = true;
    return {
        status: 'paused',
        message: 'Generování náhodných událostí bylo pozastaveno.'
    };
};

export const createResumeEventsObject = () => {
    eventsPaused = false;
    return {
        status: 'active',
        message: 'Generování náhodných událostí bylo obnoveno.'
    };
};
