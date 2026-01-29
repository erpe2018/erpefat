
import { CatBreed, BodyType } from './types';

/**
 * 数据说明：
 * 参考体长 = sqrt(理想体重最大值 / 理想BMI最大值)
 * 这样确保当体重在理想范围时，BMI 也在理想范围。
 */
export const CAT_BREEDS: CatBreed[] = [
  // 小型猫
  { 
    name: '曼基康矮脚猫', bodyType: BodyType.SMALL, 
    maleLen: 0.50, femaleLen: 0.47, 
    maleWeightRange: [3.0, 4.0], femaleWeightRange: [2.5, 3.5],
    maleBmiRange: [12.5, 16.0], femaleBmiRange: [12.0, 15.5],
    specialReminder: "曼基康矮脚猫因四肢短小，躯干线条易被视觉误导，难以直观判断胖瘦。短肢结构会给关节带来更大压力，超重会诱发关节问题。建议定期触摸肋骨评估体况，控制喂食量，减少剧烈跳跃。"
  },
  { 
    name: '斯芬克斯无毛猫', bodyType: BodyType.SMALL, 
    maleLen: 0.52, femaleLen: 0.50, 
    maleWeightRange: [3.5, 4.5], femaleWeightRange: [3.0, 4.0],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "无毛猫皮肤直接暴露，对体重波动极敏感。代谢率高，体重骤降可能预示营养不足。建议每月固定称重，根据体重灵活调整热量摄入，保证营养均衡。"
  },
  { 
    name: '德文卷毛猫', bodyType: BodyType.SMALL, 
    maleLen: 0.51, femaleLen: 0.48, 
    maleWeightRange: [3.0, 4.0], femaleWeightRange: [2.5, 3.5],
    maleBmiRange: [12.5, 15.5], femaleBmiRange: [12.0, 15.0],
    specialReminder: "德文卷毛猫体型纤细，脂肪储备少，代谢快。消瘦会导致抵抗力下降，超重则影响灵活性。建议保证充足蛋白质，观察身体线条，满足其高运动量消耗。"
  },
  // 中型猫
  { 
    name: '中华田园猫', bodyType: BodyType.MEDIUM, 
    maleLen: 0.58, femaleLen: 0.53, 
    maleWeightRange: [4.0, 5.5], femaleWeightRange: [3.0, 4.5],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "田园猫基因差异大，标准跨度广。建议摒弃统一标准，以触摸肋骨、观察腰腹线条为主，根据实际体态调整饮食。它们适应力强，但需警惕室内养育导致的运动不足。"
  },
  { 
    name: '英国短毛猫', bodyType: BodyType.MEDIUM, 
    maleLen: 0.60, femaleLen: 0.56, 
    maleWeightRange: [4.5, 6.0], femaleWeightRange: [3.5, 5.0],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "英短骨架粗壮，天生易胖，是肥胖高发品种。超重会显著增加心脏和关节负担。建议严格执行定量喂食，选择高蛋白低脂猫粮，每天引导互动运动，监测体重防止脂肪堆积。"
  },
  { 
    name: '美国短毛猫', bodyType: BodyType.MEDIUM, 
    maleLen: 0.60, femaleLen: 0.56, 
    maleWeightRange: [4.5, 6.0], femaleWeightRange: [3.5, 5.0],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "美短肌肉发达，若缺乏运动会导致肌肉流失、脂肪增多。建议保持规律互动维持肌肉量，随年龄和活动量调整热量摄入，维持匀称体态。"
  },
  { 
    name: '暹罗猫', bodyType: BodyType.MEDIUM, 
    maleLen: 0.55, femaleLen: 0.50, 
    maleWeightRange: [4.0, 5.0], femaleWeightRange: [3.0, 4.0],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "暹罗属于修长型猫咪，脂肪含量天生偏低。超标会破坏体态美感。建议注重营养均衡，因其活动量巨大，无需刻意减重，只需保证正常运动空间并观察轮廓。"
  },
  { 
    name: '加菲猫', bodyType: BodyType.MEDIUM, 
    maleLen: 0.60, femaleLen: 0.56, 
    maleWeightRange: [4.5, 6.0], femaleWeightRange: [3.5, 5.0],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "加菲猫扁脸结构且活动量低，极易肥胖。肥胖会加重呼吸道负担。建议选择易进食的浅盆，严格控能，减少油腻零食，触摸检查腹部脂肪厚度。"
  },
  { 
    name: '异国短毛猫', bodyType: BodyType.MEDIUM, 
    maleLen: 0.60, femaleLen: 0.56, 
    maleWeightRange: [4.5, 6.0], femaleWeightRange: [3.5, 5.0],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "异短（加菲）极易出现脂肪堆积。建议管控热量，引导温和运动。由于进食效率受面部结构限制，需特别关注进食量与体重的关联。"
  },
  { 
    name: '金吉拉猫', bodyType: BodyType.MEDIUM, 
    maleLen: 0.58, femaleLen: 0.53, 
    maleWeightRange: [4.0, 5.5], femaleWeightRange: [3.0, 4.5],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "长毛会严重掩盖真实体型。看似蓬松可能实则肥胖。建议定期拨开毛发触摸肋骨。饮食上需兼顾毛发营养与热量控制，防止视觉误差导致的过度喂食。"
  },
  { 
    name: '俄罗斯蓝猫', bodyType: BodyType.MEDIUM, 
    maleLen: 0.58, femaleLen: 0.53, 
    maleWeightRange: [4.0, 5.5], femaleWeightRange: [3.0, 4.5],
    maleBmiRange: [13.0, 16.5], femaleBmiRange: [12.5, 16.0],
    specialReminder: "蓝猫体态优雅，由于骨骼较细，超重会给四肢带来压力。它们性格内向，活动量可能随年龄增长下降，需注意监测其腰部曲线，保持轻盈体态。"
  },
  // 大型猫
  { 
    name: '布偶猫', bodyType: BodyType.LARGE, 
    maleLen: 0.67, femaleLen: 0.59, 
    maleWeightRange: [5.5, 8.0], femaleWeightRange: [4.0, 6.0],
    maleBmiRange: [13.5, 17.5], femaleBmiRange: [13.0, 17.0],
    specialReminder: "布偶成熟周期长达3年，生长期体重增长正常，不可过早节食。成年后因温顺懒散易肥。需拨开厚重被毛评估体况，确保生长期营养充足且成年后不超重。"
  },
  { 
    name: '缅因猫', bodyType: BodyType.LARGE, 
    maleLen: 0.74, femaleLen: 0.65, 
    maleWeightRange: [7.0, 10.0], femaleWeightRange: [5.0, 7.5],
    maleBmiRange: [14.0, 18.0], femaleBmiRange: [13.5, 17.5],
    specialReminder: "巨型猫品种，基础体重远高。不可套用普通猫标准。生长需求极高，节食会影响骨骼肌肉发育。建议以肌肉触感而非数值作为判定核心，提供高蛋白饮食。"
  },
  { 
    name: '孟加拉豹猫', bodyType: BodyType.LARGE, 
    maleLen: 0.65, femaleLen: 0.57, 
    maleWeightRange: [5.5, 7.5], femaleWeightRange: [4.0, 5.5],
    maleBmiRange: [14.0, 17.5], femaleBmiRange: [13.0, 17.0],
    specialReminder: "运动型品种，高肌肉低脂肪。体重多源于肌肉。营养不足会导致机能下降。需提供高蛋白及适量脂肪满足消耗，保证运动空间，避免将其肌肉发达误判为肥胖。"
  },
  { 
    name: '波斯猫', bodyType: BodyType.LARGE, 
    maleLen: 0.62, femaleLen: 0.55, 
    maleWeightRange: [4.5, 6.5], femaleWeightRange: [3.5, 5.0],
    maleBmiRange: [13.0, 17.0], femaleBmiRange: [12.5, 16.5],
    specialReminder: "波斯猫被毛极其浓密且极度慵懒。肥胖隐蔽性强且加重呼吸道压力。需彻底拨开毛发检查脂肪厚度，严格控能，引导慢走玩耍，关注其呼吸状态。"
  }
];

export const COLORS = {
  bg: '#f5f5f7',
  text: '#1d1d1f',
  subtext: '#86868b',
  accent: '#0066cc',
  card: '#ffffff'
};
