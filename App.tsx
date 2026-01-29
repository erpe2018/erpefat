
import React, { useState, useCallback } from 'react';
import { CAT_BREEDS } from './constants';
import { BmiCategory, AgeStage, CatBreed, BmiResult, Gender, BodyType } from './types';

export default function App() {
  const [breedIndex, setBreedIndex] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<Gender>(Gender.MALE);
  const [result, setResult] = useState<BmiResult | null>(null);

  /**
   * 核心逻辑：获取基于“体型 + 性别 + BMI状态”的定制化营养管理建议
   */
  const getCustomNutritionAdvice = (res: BmiResult) => {
    const { breed, gender, category } = res;
    const { bodyType } = breed;
    
    // 状态标识
    const prefix = `【${category}状态 · 营养策略】`;
    let mainAdvice = "";

    // 1. 小型猫 (SMALL)
    if (bodyType === BodyType.SMALL) {
      if (gender === Gender.MALE) {
        mainAdvice = "小型公猫代谢速率极快，且天性好奇好动。营养应侧重于“高能高密”。";
        if (category === BmiCategory.THIN) mainAdvice += "建议补充优质动物脂肪（如三文鱼油）和高蛋白主食，分4-5餐少量多餐投喂，诱导食欲。";
        else if (category === BmiCategory.NORMAL) mainAdvice += "维持目前的高蛋白摄入。公猫需注意预防钙磷比失调，确保骨骼强度。";
        else mainAdvice += "小型猫超重会显著压迫心脏。需严格执行定时定量，将高热量冻干换成低脂湿粮，并增加垂直空间的互动。";
      } else {
        mainAdvice = "小型母猫骨架极细，对体重承载能力弱。营养应侧重于“精细控能”。";
        if (category === BmiCategory.THIN) mainAdvice += "建议增加铁质和叶酸摄入，提供温和易消化的慕斯质地湿粮，避免消化负担。";
        else if (category === BmiCategory.NORMAL) mainAdvice += "理想体态下应减少零食比例，重点关注牙齿健康，可适当提供洁牙零食。";
        else mainAdvice += "超重会导致关节过早磨损。需削减每日主食总量10%，并撤掉所有含糖及淀粉类零食。";
      }
    } 
    // 2. 中型猫 (MEDIUM)
    else if (bodyType === BodyType.MEDIUM) {
      if (gender === Gender.MALE) {
        mainAdvice = "中型公猫是“中段肥胖”的高发人群。营养应侧重于“泌尿保护与腹部控脂”。";
        if (category === BmiCategory.THIN) mainAdvice += "可能存在消化吸收障碍，建议尝试低敏配方粮，并配合益生菌调理肠胃。";
        else if (category === BmiCategory.NORMAL) mainAdvice += "继续保持。强烈建议每日提供湿粮，保证饮水量以稀释尿液，预防公猫常见的结石风险。";
        else mainAdvice += "腹部脂肪堆积会压迫内脏。建议增加膳食纤维比例，改用大颗粒猫粮增加咀嚼感，延缓进食速度。";
      } else {
        mainAdvice = "中型母猫绝育后易出现“肚腩下垂”。营养应侧重于“内分泌平衡与抗氧化”。";
        if (category === BmiCategory.THIN) mainAdvice += "建议增加优质蛋白质比例（如蒸鸡胸肉），补充维生素B族，提升基础代谢。";
        else if (category === BmiCategory.NORMAL) mainAdvice += "平稳维持。注意膳食纤维补充（如猫草），帮助排毛并维持饱腹感。";
        else mainAdvice += "母猫肥胖易引发脂肪肝。需严格限制脂肪摄入，每日主食减量20%，配合逗猫棒进行15分钟慢速诱导运动。";
      }
    } 
    // 3. 大型猫 (LARGE)
    else {
      if (gender === Gender.MALE) {
        mainAdvice = "大型公猫生长周期长，骨骼负担极重。营养应侧重于“关节养护与肌肉建设”。";
        if (category === BmiCategory.THIN) mainAdvice += "大型猫需2-3岁定型，不可急于增重。建议提供高蛋白、含葡萄糖胺的成长粮，确保肌肉稳定发育。";
        else if (category === BmiCategory.NORMAL) mainAdvice += "极佳状态。大型公猫需控制钙质不过量，避免骨骼异常钙化。";
        else mainAdvice += "肥胖是大型公猫关节的致命伤。必须立即切换为处方减肥粮，在水中增加互动，减轻负重感。";
      } else {
        mainAdvice = "大型母猫需预防肥胖引发的代谢综合征。营养应侧重于“心脏负荷管理”。";
        if (category === BmiCategory.THIN) mainAdvice += "应关注心脏机能，提供富含牛磺酸的营养补充，确保营养能转化为身体素质而非虚胖。";
        else if (category === BmiCategory.NORMAL) mainAdvice += "维持现状。建议定期测量胸围，作为辅助体重监测的重要手段。";
        else mainAdvice += "减少红肉类投喂，改用白肉（鱼、兔）作为主蛋白源，增加互动性喂食器，消耗进食时的体力。";
      }
    }

    return `${prefix} ${mainAdvice}`;
  };

  /**
   * 核心计算逻辑：基于科普数据的多维判定
   */
  const calculate = useCallback(() => {
    const w = parseFloat(weight);
    const a = parseFloat(age);
    const bIdx = parseInt(breedIndex);

    if (isNaN(w) || isNaN(a) || isIdx(bIdx) === -1 || w <= 0 || a <= 0) {
      alert('请完善有效体重和年龄信息喵～');
      return;
    }

    const breed = CAT_BREEDS[bIdx];
    const isKitten = a < 1;
    const isSenior = a >= 12;
    const ageStage = isKitten ? AgeStage.KITTEN : (isSenior ? AgeStage.SENIOR : AgeStage.ADULT);

    // 确定参考体长、理想区间、理想体重
    let referenceLength = gender === Gender.MALE ? breed.maleLen : breed.femaleLen;
    let idealRange = gender === Gender.MALE ? breed.maleBmiRange : breed.femaleBmiRange;
    let idealWeight = gender === Gender.MALE ? breed.maleWeightRange : breed.femaleWeightRange;

    // 幼猫特殊处理
    if (isKitten) {
      // 幼猫体型约成年 80%，理想区间更窄
      referenceLength *= 0.8;
      idealRange = gender === Gender.MALE ? [12.0, 14.0] : [11.0, 13.0];
      idealWeight = [idealWeight[0] * 0.1, idealWeight[1] * 0.8]; // 粗略参考
    }

    const bmi = w / (referenceLength * referenceLength);
    const [min, max] = idealRange;
    let category = BmiCategory.NORMAL;

    if (bmi < min) category = BmiCategory.THIN;
    else if (bmi <= max) category = BmiCategory.NORMAL;
    else if (bmi <= max + 3.0) category = BmiCategory.OVERWEIGHT;
    else category = BmiCategory.OBESE;

    setResult({ 
      bmi, 
      category, 
      ageStage, 
      gender, 
      breed, 
      referenceLength, 
      idealBmi: idealRange,
      idealWeight
    });

    function isIdx(idx: number) {
      return isNaN(idx) ? -1 : idx;
    }
  }, [weight, age, breedIndex, gender]);

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-2xl text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f]">
          猫咪 BMI 测评系统
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-[#86868b] font-normal">
          二佩主任自研专业级算法 · 居家健康自测
        </p>
      </div>

      <div className="w-full max-w-xl apple-card p-10">
        <div className="space-y-8">
          {/* 性别选择 */}
          <div className="flex flex-col space-y-3">
            <label className="text-sm font-semibold text-[#1d1d1f]">猫咪性别</label>
            <div className="flex p-1 bg-[#f5f5f7] rounded-xl">
              <button
                onClick={() => setGender(Gender.MALE)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                  gender === Gender.MALE ? 'bg-white shadow-sm' : 'text-[#86868b]'
                }`}
              >
                公猫
              </button>
              <button
                onClick={() => setGender(Gender.FEMALE)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                  gender === Gender.FEMALE ? 'bg-white shadow-sm' : 'text-[#86868b]'
                }`}
              >
                母猫
              </button>
            </div>
          </div>

          {/* 品种选择 */}
          <div className="flex flex-col space-y-3">
            <label className="text-sm font-semibold text-[#1d1d1f]">品种</label>
            <select
              value={breedIndex}
              onChange={(e) => setBreedIndex(e.target.value)}
              className="w-full apple-input p-4 text-base outline-none cursor-pointer"
            >
              <option value="">请选择猫咪品种</option>
              {CAT_BREEDS.map((breed, idx) => (
                <option key={breed.name} value={idx}>{breed.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col space-y-3">
              <label className="text-sm font-semibold text-[#1d1d1f]">体重 (kg)</label>
              <input
                type="number"
                step="0.01"
                placeholder="例如: 4.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full apple-input p-4 text-base outline-none"
              />
            </div>
            <div className="flex flex-col space-y-3">
              <label className="text-sm font-semibold text-[#1d1d1f]">年龄 (周岁)</label>
              <input
                type="number"
                step="0.1"
                placeholder="例如: 3.0"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full apple-input p-4 text-base outline-none"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={calculate}
              className="w-full apple-button py-4 text-lg"
            >
              生成专业建议
            </button>
          </div>
        </div>

        {/* 结果显示 */}
        {result && (
          <div className="mt-12 pt-10 border-t border-[#d2d2d7] space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center">
              <p className="text-xs font-semibold text-[#86868b] uppercase tracking-wider mb-2">
                {result.breed.name} · {result.gender} · {result.breed.bodyType}型
              </p>
              <div className="text-7xl font-semibold text-[#1d1d1f]">
                {result.bmi.toFixed(1)}
              </div>
              <div className="mt-4 inline-flex items-center px-4 py-1.5 rounded-full bg-[#e8f3ff] text-[#0066cc] font-medium text-sm">
                体态判定：{result.category}
              </div>
              <div className="mt-6 flex justify-center gap-4 text-xs">
                <div className="p-3 bg-[#f5f5f7] rounded-xl flex-1 max-w-[140px]">
                  <p className="text-[#86868b] mb-1">理想体重参考</p>
                  <p className="text-[#1d1d1f] font-semibold">{result.idealWeight[0].toFixed(1)} - {result.idealWeight[1].toFixed(1)}kg</p>
                </div>
                <div className="p-3 bg-[#f5f5f7] rounded-xl flex-1 max-w-[140px]">
                  <p className="text-[#86868b] mb-1">理想BMI区间</p>
                  <p className="text-[#1d1d1f] font-semibold">{result.idealBmi[0]} - {result.idealBmi[1]}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 text-sm">
              <div className="p-6 bg-[#f5f5f7] rounded-2xl">
                <h3 className="font-semibold text-[#1d1d1f] mb-4 text-base flex items-center">
                  <span className="w-1 h-4 bg-[#0066cc] mr-2 rounded-full"></span>
                  养护核心建议
                </h3>
                <div className="space-y-6 text-[#424245] leading-relaxed">
                  <div className="flex flex-col space-y-2">
                    <span className="font-bold text-[#1d1d1f]">1. 营养管理</span>
                    <p className="p-4 bg-white rounded-xl border border-[#e5e5e7] text-[#1d1d1f] shadow-sm">
                      {getCustomNutritionAdvice(result)}
                    </p>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <span className="font-bold text-[#1d1d1f]">2. 品种特别提醒 ({result.breed.bodyType}型)</span>
                    <p className="leading-relaxed text-[#424245]">
                      {result.breed.specialReminder}
                    </p>
                  </div>
                </div>
              </div>

              {/* 居家 BCS 自测引导 */}
              <div className="p-6 bg-white border border-[#d2d2d7] rounded-2xl">
                <h3 className="font-semibold text-[#1d1d1f] mb-3 text-base">BCS 居家实用判断法</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#424245]">
                  <div className="flex flex-col p-2 bg-[#f9f9fb] rounded-lg">
                    <span className="font-semibold mb-1 text-[#0066cc]">1. 看</span>
                    <span>俯视：腰部应内收；侧视：腹部轻微上提。</span>
                  </div>
                  <div className="flex flex-col p-2 bg-[#f9f9fb] rounded-lg">
                    <span className="font-semibold mb-1 text-[#0066cc]">2. 摸</span>
                    <span>理想状态：轻按即能触及肋骨，但看不到凸起。</span>
                  </div>
                  <div className="flex flex-col p-2 bg-[#f9f9fb] rounded-lg">
                    <span className="font-semibold mb-1 text-[#0066cc]">3. 称</span>
                    <span>每月固定称重，波动超过 10% 建议就医检查。</span>
                  </div>
                </div>
              </div>

              {result.ageStage === AgeStage.SENIOR && (
                <div className="p-6 bg-[#fff2f2] rounded-2xl border border-[#ffdada]">
                  <h3 className="font-semibold text-[#d32f2f] mb-2 text-base">【12岁以上高龄猫医学提示】</h3>
                  <p className="text-[#c62828] leading-relaxed text-xs">
                    高龄猫肌肉自然萎缩，BMI 维持在标准区间上限（约 14-16）更有助于抵抗慢性疾病消耗。若体重突然骤降，请警惕甲亢或肾脏风险。
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-xs text-[#86868b] leading-tight">
            数据标准参考：二佩主任品种特异化体重区间矩阵 + 国际通用 BCS 评分。
            <br />
            测评结果仅供科普建议，不具备医疗诊断效力。
          </p>
        </div>
      </div>

      <footer className="mt-16 text-xs text-[#86868b]">
        &copy; 2026 二佩主任健康管理中心 · 科学守护每一只喵
      </footer>
    </div>
  );
}
