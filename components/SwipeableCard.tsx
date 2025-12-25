import React from "react";
import { Dimensions, StyleSheet, Text, Image } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");
const SWIPE_LIMIT = width * 0.25;

const SwipeableCard = ({
  item,
  onSwipe,
  index,
}: {
  item: any;
  onSwipe: () => void;
  index: number;
}) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .enabled(index === 0)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      if (Math.abs(translateX.value) > SWIPE_LIMIT) {
        const to = translateX.value > 0 ? width * 1.5 : -width * 1.5;

        translateX.value = withSpring(
          to,
          {
            damping: 15,
            stiffness: 150,
            overshootClamping: true,
          },
          (finished) => {
            if (finished) {
              runOnJS(onSwipe)();
            }
          }
        );
      } else {
        translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
        translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-width, 0, width],
      [-15, 0, 15]
    );
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  const loveIconStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, SWIPE_LIMIT],
      [0, 1],
      Extrapolation.CLAMP
    );
    return { opacity };
  });

  const deleteIconStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [-SWIPE_LIMIT, 0],
      [1, 0],
      Extrapolation.CLAMP
    );
    return { opacity };
  });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Image
          source={{ uri: item.Image }}
          style={StyleSheet.absoluteFillObject}
        />
        <Animated.View
          style={[styles.iconContainer, styles.lovePosition, loveIconStyle]}
        >
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/17587/17587007.png",
            }}
            style={styles.iconImage}
          />
        </Animated.View>
        <Animated.View
          style={[styles.iconContainer, styles.deletePosition, deleteIconStyle]}
        >
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/1828/1828665.png",
            }}
            style={styles.iconImage}
          />
        </Animated.View>

        {item.title && <Text style={styles.text}>{item.title}</Text>}
      </Animated.View>
    </GestureDetector>
  );
};

export default SwipeableCard;

const styles = StyleSheet.create({
  card: {
    width: width * 0.85,
    height: width * 1.2,
    marginTop:100,
    backgroundColor: "#6366F1",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    position: "relative",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  text: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "bold",
    zIndex: 1,
    position: "absolute",
    bottom: 20,
    left: 20,
  },
  iconContainer: {
    position: "absolute",
    top: 40,
    zIndex: 2,
    padding: 5,
  },
  iconImage: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },
  lovePosition: {
    left: 40,
    transform: [{ rotate: "-30deg" }],
  },
  deletePosition: {
    right: 40,
    transform: [{ rotate: "30deg" }],
  },
});
