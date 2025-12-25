import SwipeableCard from "@/components/SwipeableCard";
import React, { useState } from "react";
import { View, StyleSheet } from "react-native";

const INITIAL_DATA = [
  {
    id: "1",
    title: "Lagipula Hidup Akan Berakhir",
    Image:
      "https://i.pinimg.com/736x/cb/65/c0/cb65c0814af19d2de83b55826d93e93c.jpg",
  },
  {
    id: "2",
    title: "Memorandum",
    Image:
      "https://i.pinimg.com/736x/14/88/1f/14881f726e7884840eb7bed9867a50be.jpg",
  },
  {
    id: "3",
    title: "Membangun dan Menghancurkan",
    Image:
      "https://i.pinimg.com/736x/8e/29/6a/8e296abe0ee07337c944e7d20a7b89c2.jpg",
  },
];

const Settings = () => {
  const [cards, setCards] = useState(INITIAL_DATA);

  const handleSwipe = () => {
    setCards((prevCards) => {
      const [firstCard, ...restCards] = prevCards;

      const recycledCard = {
        ...firstCard,
        id: Math.random().toString(), 
      };

      return [...restCards, recycledCard];
    });
  };

  return (
    <View style={styles.container}>
      {cards.map((item, index) => {
        if (index > 2) return null;
        return (
          <View
            key={item.id}
            style={[
              styles.cardContainer,
              {
                zIndex: cards.length - index,
                top: index * 10,
                transform: [{ scale: 1 - index * 0.05 }],
              },
            ]}
          >
            <SwipeableCard
              item={item}
              index={index}
              onSwipe={handleSwipe}
            />
          </View>
        );
      })}
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  cardContainer: {
    position: "absolute",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});
