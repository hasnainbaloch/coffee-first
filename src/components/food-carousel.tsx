import { Dimensions, Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { ChevronLeft } from 'lucide-react-native';
import { Text, YStack } from 'tamagui';
import { FoodPage } from './food-page';
import type { FoodItem } from '@/types';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const INK = '#1F1B17';
const FADED = 'rgba(31,27,23,0.22)';

interface FoodCarouselProps {
  foods: FoodItem[];
  topInset: number;
  onBack: () => void;
}

export function FoodCarousel({ foods, topInset, onBack }: FoodCarouselProps) {
  const scrollX = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  return (
    <YStack width={SCREEN_W} height={SCREEN_H} bg="$background">
      <Pressable
        onPress={onBack}
        hitSlop={12}
        style={[styles.backBtn, { top: topInset + 8 }]}
      >
        <ChevronLeft size={22} color={INK} strokeWidth={2.4} />
      </Pressable>

      <YStack
        position="absolute"
        top={topInset + 56}
        left={20}
        zIndex={3}
        pointerEvents="none"
      >
        <Text fontSize={56} fontWeight="800" color={FADED} letterSpacing={-1.5} lineHeight={56}>
          Menu
        </Text>
      </YStack>

      <Animated.FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <FoodPage food={item} index={index} scrollX={scrollX} topInset={topInset} />
        )}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={SCREEN_W}
        snapToAlignment="start"
        decelerationRate="fast"
        onScroll={onScroll}
        scrollEventThrottle={16}
        bounces={false}
        getItemLayout={(_, index) => ({
          length: SCREEN_W,
          offset: SCREEN_W * index,
          index,
        })}
      />
    </YStack>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,252,247,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
});
