const { db, admin } = require('../config/firebase');

const EVENT_CODES = {
    'Tech Recruitment': 'RECRUIT',
    'Tech Fusion': 'FUSION',
    'Graphinova': 'GRAPHI',
    'Paper Innovations': 'PAPER',
    'Posternova': 'POSTER',
    'Quizomania': 'QUIZ',
    'Cine Quest': 'CINE'
};

const generateToken = async (eventName) => {
    const eventCode = EVENT_CODES[eventName] || 'EVENT';
    const counterRef = db.collection('counters').doc(eventCode);

    try {
        const result = await db.runTransaction(async (transaction) => {
            const counterDoc = await transaction.get(counterRef);

            let count = 1;
            if (counterDoc.exists) {
                count = counterDoc.data().count + 1;
            }

            transaction.set(counterRef, { count }, { merge: true });

            // Format to 3 digits (e.g., 001, 012, 123)
            const paddedCount = count.toString().padStart(3, '0');
            return `${eventCode}${paddedCount}`;
        });

        return result;
    } catch (error) {
        console.error("Error generating token:", error);
        throw new Error("Failed to generate unique token");
    }
};

module.exports = { generateToken };
