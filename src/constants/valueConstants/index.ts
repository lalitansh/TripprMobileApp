import {scale, verticalScale, moderateScale} from 'react-native-size-matters';

const normalizeText = moderateScale;

const R = {
  normalizeText: moderateScale,
  termsHitSlop: {top: 22, bottom: 22, left: 30, right: 30},
  DashboardSectionIcon: 25,
  calendarWeekIcon: normalizeText(50),
  innerArrowIcon: normalizeText(24),
  normal12: normalizeText(12),
  normal11: normalizeText(11),
  normal13: normalizeText(13),
  normal14: normalizeText(14),
  big: normalizeText(16),
  big18: normalizeText(18),
  big20: normalizeText(20),
  big22: normalizeText(22),
  dashboardSectionIcon: normalizeText(26),
  small: normalizeText(10),
  smaller: normalizeText(8),
};

export {R};
