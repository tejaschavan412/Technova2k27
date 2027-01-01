const whatsappLinks = {
    'Tech Recruitment': 'https://chat.whatsapp.com/KgHelCID9fP6H45rSTB7aA?mode=gi_t',
    'Tech Fusion': 'https://chat.whatsapp.com/LryABAgrSsaBlZr0y26QkZ?mode=gi_t',
    'Graphinova': 'https://chat.whatsapp.com/Kp5OabwFuFF6hIeyFO2Utm?mode=gi_t',
    'Paper Innovations': 'https://chat.whatsapp.com/KOTkCadIifbC23OPF9atcI?mode=gi_t',
    'Posternova': 'https://chat.whatsapp.com/CVsL2zlhtWT9Jad1NrzQhy?mode=gi_t',
    'Quizomania': 'https://chat.whatsapp.com/FPVRH0QjgDL69fAvZyBEIX?mode=hqctswa',
    'Cine Quest': 'https://chat.whatsapp.com/E337HpcrJRYGfvvNx8ZBiE?mode=gi_t'
};

const getWhatsAppLink = (eventName) => {
    return whatsappLinks[eventName] || 'https://chat.whatsapp.com/placeholder';
};

module.exports = { getWhatsAppLink };
