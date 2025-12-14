import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

const FindSize = (size: number): number => {
    return parseFloat((size * (width / 414)).toString());
};

export const Sizes = {
    // Font Sizes
    _18: FindSize(18),
    _16: FindSize(16),
    _14: FindSize(14),
    _12: FindSize(12),
    _10: FindSize(10),
    _11: FindSize(11),
    // Other Sizes
    _5: FindSize(5),
    _6: FindSize(6),
    _7: FindSize(7),
    _8: FindSize(8),
    _13: FindSize(13),
    _15: FindSize(15),
    _20: FindSize(20),
    _22: FindSize(22),
    _24: FindSize(24),
    _25: FindSize(25),
    _26: FindSize(26),
    _28: FindSize(28),
    _30: FindSize(30),
    _32: FindSize(32),
    _37: FindSize(37),
    _40: FindSize(40),
    _50: FindSize(50),
    _60: FindSize(60),
    _45: FindSize(45),
    _48: FindSize(48),
    _80: FindSize(80),
    _94: FindSize(94),
    _112: FindSize(112),
    _125: FindSize(125),
    _182: FindSize(182),
    _200: FindSize(200),
    _227: FindSize(227),
    FindSize,
    width,
    height,
};