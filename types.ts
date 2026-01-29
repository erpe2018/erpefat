
export enum BmiCategory {
  THIN = '偏瘦',
  NORMAL = '理想',
  OVERWEIGHT = '超重',
  OBESE = '肥胖'
}

export enum AgeStage {
  KITTEN = '幼猫',
  ADULT = '成年猫',
  SENIOR = '高龄猫'
}

export enum Gender {
  MALE = '公猫',
  FEMALE = '母猫'
}

export enum BodyType {
  SMALL = '小型',
  MEDIUM = '中型',
  LARGE = '大型'
}

export interface CatBreed {
  name: string;
  bodyType: BodyType;
  // 理想体长预设 (单位: m) - 基于 理想体重/理想BMI 逆推得出
  maleLen: number;
  femaleLen: number;
  // 理想体重参考 [min, max] (单位: kg)
  maleWeightRange: [number, number];
  femaleWeightRange: [number, number];
  // 理想 BMI 区间 [min, max]
  maleBmiRange: [number, number];
  femaleBmiRange: [number, number];
  // 品种特别提醒
  specialReminder: string;
}

export interface BmiResult {
  bmi: number;
  category: BmiCategory;
  ageStage: AgeStage;
  gender: Gender;
  breed: CatBreed;
  referenceLength: number;
  idealBmi: [number, number];
  idealWeight: [number, number];
}
