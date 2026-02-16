import { StyleSheet } from 'react-native';
const RANGE = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60] as const;
type Range = (typeof RANGE)[number];


type SpacingKey =
  | `m${Range}`
  | `mT${Range}`
  | `mB${Range}`
  | `mL${Range}`
  | `mR${Range}`
  | `mH${Range}`
  | `mV${Range}`
  | `p${Range}`
  | `pT${Range}`
  | `pB${Range}`
  | `pL${Range}`
  | `pR${Range}`
  | `pH${Range}`
  | `pV${Range}`
  | `gap${Range}`
  | `bR${Range}`
  | 'mAuto'
  | 'mLauto'
  | 'mRauto'
  | 'mTauto'
  | 'mBauto'
  | 'mHauto'
  | 'mVauto';

const layout: Record<SpacingKey, any> = {} as Record<SpacingKey, any>;

RANGE.forEach(v => {
  layout[`m${v}`] = { margin: v };
  layout[`mT${v}`] = { marginTop: v };
  layout[`mB${v}`] = { marginBottom: v };
  layout[`mL${v}`] = { marginLeft: v };
  layout[`mR${v}`] = { marginRight: v };
  layout[`mH${v}`] = { marginHorizontal: v };
  layout[`mV${v}`] = { marginVertical: v };

  layout[`p${v}`] = { padding: v };
  layout[`pT${v}`] = { paddingTop: v };
  layout[`pB${v}`] = { paddingBottom: v };
  layout[`pL${v}`] = { paddingLeft: v };
  layout[`pR${v}`] = { paddingRight: v };
  layout[`pH${v}`] = { paddingHorizontal: v };
  layout[`pV${v}`] = { paddingVertical: v };

  layout[`gap${v}`] = { gap: v };
  layout[`bR${v}`] = { borderRadius: v };
});


layout.mAuto = { margin: 'auto' };
layout.mLauto = { marginLeft: 'auto' };
layout.mRauto = { marginRight: 'auto' };
layout.mTauto = { marginTop: 'auto' };
layout.mBauto = { marginBottom: 'auto' };
layout.mHauto = { marginHorizontal: 'auto' };
layout.mVauto = { marginVertical: 'auto' };

export default StyleSheet.create(layout);
