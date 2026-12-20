
const calculateMatchScore = (lostItem, foundItem) => {
    let score = 0;

    // Compare item names
    const lostName = (lostItem.name || '').toLowerCase().trim();
    const foundName = (foundItem.name || '').toLowerCase().trim();

    if (lostName && foundName && lostName === foundName) {
        score += 40;
    } else if (
        lostName && foundName &&
        (lostName.includes(foundName) || foundName.includes(lostName))
    ) {
        score += 25;
    }

    // Compare categories
    if (
        lostItem.category &&
        foundItem.category &&
        lostItem.category === foundItem.category
    ) {
        score += 25;
    }

    // Compare locations
    const lostLocation = (lostItem.location || '').toLowerCase().trim();
    const foundLocation = (foundItem.location || '').toLowerCase().trim();

    if (
        lostLocation &&
        foundLocation &&
        lostLocation === foundLocation
    ) {
        score += 25;
    } else if (
        lostLocation &&
        foundLocation &&
        (lostLocation.includes(foundLocation) ||
         foundLocation.includes(lostLocation))
    ) {
        score += 15;
    }

    // Compare descriptions
    const lostWords = new Set(
        (lostItem.description || '').toLowerCase().split(/\s+/)
    );

    const foundWords = new Set(
        (foundItem.description || '').toLowerCase().split(/\s+/)
    );

    const commonWords = [...lostWords].filter(
        word => word.length > 3 && foundWords.has(word)
    );

    if (commonWords.length > 0) {
        score += Math.min(commonWords.length * 2, 10);
    }

    return Math.min(score, 100);
};

module.exports = calculateMatchScore;
