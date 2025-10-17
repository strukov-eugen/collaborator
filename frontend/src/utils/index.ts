// Универсальная функция для добавления или обновления элемента в массиве
export const updateArrayState = <T extends { _id: string }>(prevArray: T[], newItem: T): T[] => {
    const itemIndex = prevArray.findIndex((item) => item._id === newItem._id);

    if (itemIndex !== -1) {
        // Если элемент найден, обновляем его
        const updatedArray = [...prevArray];
        updatedArray[itemIndex] = newItem;
        return updatedArray;
    } else {
        // Если элемент не найден, добавляем его в список
        return [...prevArray, newItem];
    }
};