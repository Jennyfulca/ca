/* ============================================================
   食疗方英文文案（Five-Movement 主方 + Six-Qi 兼调方）
   与 index.html 中的 RECIPES / QI_RECIPE 按 ill 键一一对应。
   结构：RX_EN[illKey] = { name, effect, match, desc, ing[], steps[], tip, warn }
   ============================================================ */
window.RX_EN = {

  /* ---------- 五运主方（10） ---------- */

  /* 甲 · 土运太过 → 脾困湿盛 */
  p_chixiaodou: {
    name: 'Adzuki Bean, Coix Seed & Chinese Yam Soup',
    effect: 'Strengthen Spleen & drain damp · ease phlegm, lighten the body',
    match: 'Earth Movement in Excess · damp turbidity prevails | with adzuki bean, coix seed, Chinese yam',
    desc: 'In an Earth-Movement-in-Excess year damp qi prevails: the Spleen-Earth becomes congested and prone to phlegm-damp. This soup follows the principle of "gently percolating damp with the bland and fortifying the Spleen with the sweet-neutral": adzuki bean promotes urination, coix seed percolates damp, Chinese yam tonifies the Spleen without cloying, and euryale seed secures the Spleen and contains damp. A sound everyday base formula for damp-heavy constitutions.',
    ing: [
      'Adzuki bean (Phaseolus calcaratus) 30g — not the common red bean; the small slender-grain variety is best',
      'Raw coix seed (Job\'s tears) 30g — use stir-fried coix in pregnancy',
      'Fresh Chinese yam 150g (or 30g dried)',
      'Euryale seed (foxnut) 15g, aged tangerine peel 3g',
      'Fresh ginger, 2 slices (to offset coix seed\'s cool nature)'
    ],
    steps: [
      'Rinse adzuki bean, coix seed and euryale seed; soak in cold water for 2 hours (overnight is even better).',
      'Add about 1200ml water, bring to a rolling boil, then simmer gently for 40 minutes until the beans split open.',
      'Peel and cut the fresh yam into irregular chunks (wear gloves to avoid itching), add with the tangerine peel and ginger; cook a further 20 minutes.',
      'Simmer until the yam is soft and glutinous and the broth lightly thickened. Do not add sugar; for a sweeter taste add one jujube.'
    ],
    tip: 'Twice or three times a week, as breakfast or an afternoon snack. Keep the diet light and less sweet or greasy, and take a slow 100-step walk after meals to strengthen the damp-draining effect.',
    warn: 'In pregnancy omit coix seed and add 20g stir-fried white lentil. Not for prolonged use if you have a dry mouth, constipation, a red tongue or a thin coating.'
  },

  /* 己 · 土运不及 → 脾气虚 */
  p_fuling: {
    name: 'Chinese Yam, Poria & Millet Congee',
    effect: 'Fortify the Spleen & boost qi · nurture the stomach, harmonise the middle',
    match: 'Earth Movement in Deficiency · Spleen qi inherently weak | with Chinese yam, poria, millet',
    desc: 'When Earth Movement is in Deficiency the Spleen qi is inherently weak and wind-wood encroaches upon it, so transformation and transportation lose their power. This congee uses millet to nurture the stomach, Chinese yam to fortify the Spleen, poria to strengthen the Spleen and percolate damp, and lotus seed with jujube to tonify the middle and boost qi. Warm, soft and easy to digest — ideal long-term use for Spleen deficiency with poor appetite and post-meal bloating.',
    ing: [
      'Millet 50g (or millet 30g plus rice 20g)',
      'Fresh Chinese yam 100g',
      'Poria powder 10g (or grind 10g poria slices into powder)',
      'Lotus seed 15g (pith removed), 3 jujubes (stoned)',
      'About 900ml water'
    ],
    steps: [
      'Rinse the millet once; soak the lotus seed in warm water for 30 minutes.',
      'Once the water boils, add the millet and lotus seed and cook gently for 20 minutes, stirring now and then to prevent sticking.',
      'Peel and dice the Chinese yam, add with the jujubes, and cook a further 15 minutes until the congee thickens.',
      'Off the heat, stir in the poria powder, let it stand for 3 minutes and serve.'
    ],
    tip: 'One bowl at breakfast, eaten warm. Afterwards, rub the abdomen clockwise with the palm 36 times to assist the Spleen in its transformation.',
    warn: 'Pause during colds with fever, or when there is bloating with a thick, greasy tongue coating. If you have diabetes, control the total amount and omit sugar.'
  },

  /* 丙 · 水运太过 → 肾寒 */
  p_heizhi: {
    name: 'Black Sesame, Walnut & Black Soybean Milk',
    effect: 'Warm the Kidney & fill the essence · moisten and nourish lower back and knees',
    match: 'Water Movement in Excess · cold water prevails | with black soybean, black sesame, walnut',
    desc: 'When Water Movement is in Excess, cold qi circulates and Kidney-Yang easily becomes bound by cold. This milk follows the principle that "black enters the Kidney": black soybean tonifies the Kidney, black sesame fills the essence, and walnut warms the Kidney and moistens the intestines. A little ginger disperses the cold — warming yet not drying — suited to those with cold extremities and a heavy, aching lower back and knees, taken warm in the morning.',
    ing: [
      'Black soybean 40g, black sesame 15g',
      '2 walnut kernels (about 15g)',
      'Fresh ginger, 1 slice (about 2g)',
      '800ml water; 2 stoned jujubes may be added for flavour'
    ],
    steps: [
      'Soak the black soybean for 6–8 hours in advance (or overnight).',
      'Put all ingredients into a blender, add water to 800ml, and use the "soybean milk" or "rice paste" program.',
      'After blending, simmer for a further 3 minutes to cook it thoroughly (black soybean must be fully cooked — raw soybean milk is toxic).',
      'Strain or not, as you prefer. Drink warm; do not chill it.'
    ],
    tip: 'Three or four times a week, taken warm at breakfast. In winter add 2 longan fruits. A 15-minute warm foot soak before bed also helps.',
    warn: 'Use caution with beans if you have chronic kidney disease, an acute flare of gout, or high uric acid. If you have loose stools, reduce the black sesame.'
  },

  /* 辛 · 水运不及 → 肾精虚 */
  p_sangye: {
    name: 'Mulberry, Goji Berry & Black Soybean Soup',
    effect: 'Tonify the Kidney & fill the essence · nourish blood, darken the hair',
    match: 'Water Movement in Deficiency · Kidney essence inherently weak | with mulberry, goji berry, black soybean',
    desc: 'When Water Movement is in Deficiency the Kidney essence is inherently weak, showing as low energy, aching weak lower back and knees, forgetfulness and tinnitus. This soup uses mulberry to nourish yin and blood, goji berry to tend the Liver and Kidney, black soybean to tonify the Kidney, and walnut to moisten and nourish. It is "nourishing yet not cloying, tonifying yet not drying" in character, and suits slow, gentle long-term replenishment.',
    ing: [
      'Black soybean 30g, dried mulberry 15g (or fresh mulberry 40g)',
      'Goji berry 10g, walnut kernels 15g',
      'Aged tangerine peel 3g (to prevent cloying the stomach)',
      'About 900ml water; a little rock sugar may be added'
    ],
    steps: [
      'Soak the black soybean for at least 4 hours.',
      'Add the black soybean to water and cook for 30 minutes first, until soft.',
      'Add the mulberry, walnut and tangerine peel and cook a further 15 minutes.',
      'Add the goji berry 3 minutes before turning off the heat (long cooking destroys it), and serve warm.'
    ],
    tip: 'Three times a week, taken warm in the late afternoon (5–7pm, when the Kidney meridian is at its peak). Go to bed early and avoid overwork to conserve essence.',
    warn: 'If you have Spleen deficiency with loose stools or heavy phlegm-damp, take small amounts frequently. Stop during a cold. If you have diabetes, omit sugar.'
  },

  /* 戊 · 火运太过 → 心火 */
  p_lianzi: {
    name: 'Lotus Plumule & Bamboo Leaf Tea',
    effect: 'Clear the Heart & drain fire · relieve irritability, calm the spirit',
    match: 'Fire Movement in Excess · Heart fire flares | with lotus plumule, bamboo leaf, ophiopogon',
    desc: 'When Fire Movement is in Excess, scorching summer heat prevails and Heart fire easily flames upward, bringing irritability, mouth ulcers and insomnia. This tea uses lotus plumule to clear Heart fire, bamboo leaf to guide heat downward, ophiopogon to nourish yin and generate fluid, and licorice to harmonise the middle. Bitter, yet it does not damage the upright qi — suited to those with excess Heart fire, taken as an afternoon tea.',
    ing: [
      'Lotus plumule 2g (about 20 tiny sprouts; reduce to 1g if too bitter)',
      'Light bamboo leaf 3g, ophiopogon tuber 6g',
      'Raw licorice root 2g',
      '500ml boiling water'
    ],
    steps: [
      'Put all ingredients into a cup and pour over water at 95°C or above.',
      'Cover and steep for 8–10 minutes, then drink once it has cooled a little.',
      'The leaves may be topped up twice; drink the same day and do not keep any overnight.'
    ],
    tip: 'One cup a day, drunk from mid-afternoon to early evening (too late may disturb sleep). Pair with a 20-minute midday nap, and keep the mind calm and free of anger.',
    warn: 'Not for a weak, cold Spleen-Stomach or if you readily get loose stools. Use lotus plumule with caution if you have low blood pressure or a slow pulse. Avoid in pregnancy.'
  },

  /* 癸 · 火运不及 → 心阳虚 */
  p_guiyuan: {
    name: 'Longan, Jujube & Millet Congee',
    effect: 'Warm & nourish Heart yang · boost qi, settle the spirit',
    match: 'Fire Movement in Deficiency · Heart yang inherently weak | with longan, jujube, millet',
    desc: 'When Fire Movement is in Deficiency the Heart qi is inherently weak and cold water encroaches upon it, showing as palpitations and shortness of breath, cold hands and feet, and low spirits. This congee uses longan to warm and nourish the Heart and Spleen, jujube to tonify the middle and boost qi, millet to nurture the stomach and settle the spirit, with a little ginger to warm and open the yang. Warm, moist and gentle — best eaten warm at breakfast or before bed.',
    ing: [
      'Millet 50g, 8 longan pulp fruits',
      '3 stoned jujubes, 2 slices fresh ginger',
      'About 900ml water; 6g goji berry may be added'
    ],
    steps: [
      'Rinse the millet; tear the jujubes open and rinse the longan pulp lightly.',
      'Once the water boils, add the millet, jujubes and ginger and cook gently for 20 minutes.',
      'Add the longan pulp and cook a further 8 minutes until the congee is thick and fragrant.',
      'Scatter in the goji berry off the heat, let stand for 3 minutes and serve.'
    ],
    tip: 'One bowl at breakfast or dinner. Before bed, soak the feet in hot water until a light sweat appears, to help the yang enter the yin.',
    warn: 'Not for a dry mouth with sore throat, a red tongue and yellow coating (signs of internal heat). If your blood sugar runs high, omit the longan and reduce the jujubes.'
  },

  /* 庚 · 金运太过 → 肺燥 */
  li: {
    name: 'Snow Pear, Tremella & Lily Bulb Dessert Soup',
    effect: 'Moisten the Lung & generate fluid · clear dryness, stop cough',
    match: 'Metal Movement in Excess · dryness prevails | with snow pear, tremella, lily bulb',
    desc: 'When Metal Movement is in Excess, dryness circulates and Lung-Metal becomes hyperactive, easily injuring the body fluids — giving a dry cough with little phlegm, a dry nose and mouth, and dry skin. This soup uses tremella to nourish yin and moisten dryness, snow pear to clear the Lung and generate fluid, and lily bulb to moisten the Lung and settle the spirit — the classic moistening formula for autumn dryness.',
    ing: [
      'Dried tremella 1 piece (about 10g), 1 snow pear',
      'Fresh lily bulb 30g (or 10g dried)',
      'A little rock sugar, goji berry 6g',
      'About 900ml water'
    ],
    steps: [
      'Soak the tremella in cold water for 2 hours, remove the yellow base and tear into small pieces.',
      'Add water and simmer the tremella for 40 minutes until it becomes gelatinous and the broth turns slightly thick.',
      'Core and cut the snow pear (leaving the peel on is more moistening), add with the lily bulb and simmer a further 20 minutes.',
      'Dissolve the rock sugar, add the goji berry just before turning off the heat, and eat warm.'
    ],
    tip: 'Twice or three times a week, especially in autumn and winter. Drink more warm water, keep the room reasonably humid, and avoid spicy, grilled and roasted foods.',
    warn: 'Not for a wind-cold cough (thin, clear white phlegm and aversion to cold). If you have diabetes, use monk fruit in place of rock sugar.'
  },

  /* 乙 · 金运不及 → 肺卫虚 */
  p_huangqi: {
    name: 'Astragalus & Chinese Yam Stewed Chicken Soup',
    effect: 'Reinforce the Lung & secure the exterior · boost qi, guard against wind',
    match: 'Metal Movement in Deficiency · Lung and defensive qi weak | with astragalus, Chinese yam, jujube',
    desc: 'When Metal Movement is in Deficiency the Lung qi is inherently weak and the defensive exterior is not secured — hence frequent colds, shortness of breath and sweating with the slightest exertion. This soup uses astragalus to boost qi and secure the exterior, Chinese yam to fortify the Spleen and benefit the Lung (strengthening earth to generate metal), jujube to nourish blood, and ginger to disperse cold. It replenishes without drying, making it well suited to pre-season and pre-flu conditioning.',
    ing: [
      'Astragalus 15g, fresh Chinese yam 150g',
      '1 chicken leg (about 250g; skinless is lighter)',
      '3 stoned jujubes, 3 slices fresh ginger',
      'Goji berry 6g, 1200ml water'
    ],
    steps: [
      'Chop the chicken into pieces, blanch in cold water to remove the scum, then rinse clean.',
      'Put the chicken, astragalus, jujubes and ginger into a clay pot, add water, bring to a boil over high heat, then simmer for 50 minutes.',
      'Add the yam and simmer a further 20 minutes until soft and glutinous.',
      'Add the goji berry off the heat and season with a little salt (keep it light).'
    ],
    tip: 'Once or twice a week. Moderate outdoor activity strengthens the defensive qi; after sweating, dry promptly and keep out of the wind.',
    warn: 'Stop during a cold with fever or a sore throat. If you have high blood pressure, reduce the astragalus to 10g. Use caution if you run hot easily.'
  },

  /* 壬 · 木运太过 → 肝旺脾弱 */
  p_meigui: {
    name: 'Rose & Tangerine Peel Millet Congee',
    effect: 'Soothe the Liver & regulate qi · fortify the Spleen, harmonise the stomach',
    match: 'Wood Movement in Excess · strong Liver overacts on the Spleen | with rose, tangerine peel, millet',
    desc: 'When Wood Movement is in Excess the Liver qi easily flares and overacts on the Spleen-Earth, bringing mood swings, distension in the flanks, light sleep — and the Spleen and Stomach suffer in turn. This congee uses dried rose to soothe the Liver and dissolve constraint, tangerine peel to regulate qi and fortify the Spleen, millet to nurture the stomach, and jujube to tonify the middle. It embodies the principle: "when the Liver is diseased, know that it passes to the Spleen — so fortify the Spleen first."',
    ing: [
      'Millet 50g, 5 dried rose buds',
      'Aged tangerine peel 3g, 3 stoned jujubes',
      'Poria powder 6g (optional)',
      'About 900ml water'
    ],
    steps: [
      'Rinse the millet; soak the tangerine peel in warm water until soft and shred it.',
      'Once the water boils, add the millet, tangerine peel and jujubes and cook gently for 25 minutes until the congee thickens.',
      'Off the heat, add the rose buds, cover and let stand for 5 minutes (long cooking drives the fragrance away).',
      'Stir in the poria powder if desired and eat warm.'
    ],
    tip: 'One bowl at breakfast. Go to bed early to tend the Liver, walk 20 minutes a day, and let anger be replaced by forbearance.',
    warn: 'Rose is blood-moving: use caution in pregnancy or with heavy menstrual bleeding. If you have excess stomach acid, reduce the tangerine peel.'
  },

  /* 丁 · 木运不及 → 肝血虚 */
  danggui: {
    name: 'Angelica & Jujube Stewed Egg',
    effect: 'Nourish blood & soften the Liver · replenish deficiency, moisten dryness',
    match: 'Wood Movement in Deficiency · Liver blood inherently weak | with angelica, jujube, egg',
    desc: 'When Wood Movement is in Deficiency the Liver blood is inherently weak, bringing fatigue, gritty eyes and dull, brittle nails. This formula uses angelica to nourish and move the blood, jujube to tonify the middle and boost qi, and egg to nourish yin and blood, with a little ginger to warm and open the channels. It "replenishes the blood without causing stagnation" — an everyday conditioning dish for women and for those whose eyes have been overworked.',
    ing: [
      'Angelica slices 6g (prefer the body of the root, "guanshen")',
      '4 stoned jujubes, 1–2 eggs',
      '2 slices fresh ginger, a little brown sugar',
      'About 700ml water'
    ],
    steps: [
      'Lower the eggs into cold water and boil them hard-boiled; peel and prick them a few times with a toothpick so the flavour soaks in.',
      'Add the angelica, jujubes and ginger to water and simmer for 20 minutes to draw out the flavour.',
      'Add the eggs and brown sugar and simmer gently for a further 10 minutes.',
      'Drink the broth and eat the eggs; discard the angelica slices.'
    ],
    tip: 'Twice or three times a week; a three-day course after the menstrual period is especially good. Go to bed early and look into the distance every half hour of reading to rest the eyes.',
    warn: 'Stop during heavy menstrual bleeding, if you have a bleeding tendency, or during a cold with fever. If you have loose stools, reduce the angelica to 3g. Avoid in pregnancy.'
  },

  /* ---------- 六气兼调方（6） ---------- */

  /* 厥阴风木 */
  q_juancai: {
    name: 'Mulberry Leaf, Chrysanthemum & Mint Drink',
    effect: 'Dispel wind & clear the Liver · benefit the head and eyes',
    match: 'Jueyin wind-wood · wind qi in motion | with mulberry leaf, chrysanthemum, mint',
    desc: 'When wind-wood supervises the heavens, wind qi is in motion, and one easily sees unclear vision, an itchy throat and an irritable mood. This drink uses mulberry leaf and chrysanthemum to clear the Liver and disperse wind, mint to gently open the upper burner, and licorice to harmonise the middle. Best as a daily tea when the spring breeze rises or when the head and face feel uncongested.',
    ing: [
      'Mulberry leaf 5g, chrysanthemum 5g',
      'Mint 2g (add at the end), licorice 2g',
      '500ml boiling water'
    ],
    steps: [
      'Put the mulberry leaf, chrysanthemum and licorice into a cup and pour over boiling water; steep for 5 minutes.',
      'Add the mint and steep for 2 minutes more (mint loses its aroma if steeped too long).',
      'Drink the same day; do not keep any overnight.'
    ],
    tip: 'One cup a day, taken in the morning. Keep out of the strong wind, and keep the mood smooth.',
    warn: 'Reduce the amount if the Spleen and Stomach are weak and cold, or if you get loose stools. Use chrysanthemum with caution if you have low blood pressure.'
  },

  /* 少阴君火 */
  q_heizhi: {
    name: 'Kelp, Black Soybean & Pork Rib Soup',
    effect: 'Salty-cool, clears heat · nourish yin, descend fire',
    match: 'Shaoyin sovereign fire · upper burner runs hot | with kelp, black soybean, pork ribs',
    desc: 'When sovereign fire supervises the heavens the weather runs hot, and the upper burner and Heart system easily grow hot. This soup uses salty-cool kelp to soften and clear, black soybean to tonify the Kidney and clear heat, and pork ribs to nourish yin. It takes the principle of "salty and cool overcome heat" — clearing without being harsh — and suits a flushed face, mouth ulcers and an irritable disposition.',
    ing: [
      'Kelp knots 80g (rehydrated), black soybean 30g',
      'Pork ribs 200g, 2 slices fresh ginger',
      '1200ml water, a little salt'
    ],
    steps: [
      'Soak the black soybean for 2 hours; rehydrate the kelp, rinse and cut into sections.',
      'Blanch the ribs to remove the scum.',
      'Put everything into a pot, bring to a boil over high heat, then simmer for 60 minutes.',
      'Season with a little salt; drink the broth and eat the solids.'
    ],
    tip: 'Once or twice a week. Pair with a short midday rest and a calm, less irritable mind.',
    warn: 'Use kelp with caution if you have thyroid disease (especially hyperthyroidism). If the Spleen and Stomach are weak and cold, add extra ginger slices.'
  },

  /* 太阴湿土 */
  q_fuling: {
    name: 'Tangerine Peel, Poria & Coix Seed Tea',
    effect: 'Bitter-warm, dry damp · fortify the Spleen, transform turbidity',
    match: 'Taiyin damp earth · damp burdens the Spleen-Earth | with tangerine peel, poria, coix seed',
    desc: 'When damp earth supervises the heavens the weather is damp, and the Spleen-Earth easily becomes burdened by damp. This tea uses tangerine peel to regulate qi and dry damp, poria to fortify the Spleen and percolate damp, and coix seed to promote urination — once qi transforms, damp resolves. Well suited as a daily tea for heaviness, a sticky mouth and a thick, greasy tongue coating.',
    ing: [
      'Aged tangerine peel 5g, poria slices 10g',
      'Stir-fried coix seed 15g',
      '600ml boiling water'
    ],
    steps: [
      'Soften the tangerine peel in warm water; rinse the poria and coix seed lightly.',
      'Put the ingredients into a thermos, pour over boiling water and steep for 20 minutes.',
      'The leaves may be topped up twice; drink the same day.'
    ],
    tip: 'One cup a day. Keep the diet less sweet and greasy, keep the room dry, and wear breathable clothing.',
    warn: 'Not for yin deficiency with scanty fluid, a dry mouth or constipation. Omit the coix seed in pregnancy.'
  },

  /* 少阳相火 */
  q_wumei: {
    name: 'Smoked Plum & Hawthorn Drink',
    effect: 'Sour-cool, gathers fire · generate fluid, open the appetite',
    match: 'Shaoyang ministerial fire · fire qi in excess | with smoked plum, hawthorn, licorice',
    desc: 'When ministerial fire supervens the heavens, fire qi is in excess, giving rise to dry heat, a dry mouth and a bitter taste. This drink uses sour smoked plum to gather fire and generate fluid, hawthorn to digest food and clear stagnation, and licorice to harmonise the middle. Sour and sweet together transform yin. Best taken warm in late spring and summer when the weather is dry and hot and the appetite is poor.',
    ing: [
      'Smoked plum (wumei) 3 pieces, hawthorn slices 10g',
      'Licorice 2g, a little rock sugar',
      'About 700ml water'
    ],
    steps: [
      'Rinse the smoked plum, hawthorn and licorice, and soak for 20 minutes.',
      'Bring to a boil over high heat, then simmer for 20 minutes.',
      'Dissolve the rock sugar, strain, and drink warm or at room temperature.'
    ],
    tip: 'Twice or three times a week, after meals. If you have excess stomach acid, keep it weak and the amount small.',
    warn: 'Use caution if you have gastric ulcers or excess stomach acid. Not for drinking in large quantities on an empty stomach.'
  },

  /* 阳明燥金 */
  q_taoren: {
    name: 'Lily Bulb & Apricot Kernel Honey Drink',
    effect: 'Bitter-warm, moistens dryness · descend qi, stop cough',
    match: 'Yangming dryness-metal · dryness qi in excess | with lily bulb, apricot kernel, honey',
    desc: 'When dryness-metal supervises the heavens, dryness prevails and the Lung and the skin become easily parched. This drink uses lily bulb to moisten the Lung, apricot kernel to descend qi and stop cough, and honey to moisten dryness and smooth the intestines, with a little tangerine peel to move the qi. Moist without cloying — suited to a dry cough, constipation and dry skin.',
    ing: [
      'Dried lily bulb 10g, southern apricot kernel 10g',
      'Tangerine peel 2g, honey 1 teaspoon',
      '600ml water'
    ],
    steps: [
      'Soak the lily bulb in warm water for 30 minutes; crush the apricot kernel lightly.',
      'Add the lily bulb, apricot kernel and tangerine peel to water and boil for 20 minutes.',
      'Cool to below 60°C, then stir in the honey (high temperature destroys its virtue).'
    ],
    tip: 'One cup a day, taken morning and evening. Drink more warm water and avoid spicy and deep-fried foods.',
    warn: 'Bitter apricot kernel (the northern, toxic kind) must be replaced by the sweet southern kernel. Reduce the honey if you have loose stools.'
  },

  /* 太阳寒水 */
  q_shengjiang: {
    name: 'Ginger, Longan & Jujube Tea',
    effect: 'Acrid-hot, disperses cold · warm and open the yang',
    match: 'Taiyang cold water · cold qi in excess | with ginger, longan, jujube',
    desc: 'When cold water supervises the heavens, cold qi prevails and the Kidney and lower burner easily grow cold. This tea uses acrid-warm ginger to disperse the cold, longan to warm and nourish the Heart and Spleen, and jujube to tonify the middle and boost qi — acrid and sweet together, warming yet not fierce. Best taken warm in the morning by those with cold extremities and cold pain in the abdomen.',
    ing: [
      'Fresh ginger 3 slices (about 6g, with skin on)',
      '5 longan pulp fruits, 3 stoned jujubes',
      'A little brown sugar, 500ml water'
    ],
    steps: [
      'Slice the ginger thinly and tear the jujubes open.',
      'Add all ingredients to water, bring to a boil over high heat, then simmer for 12 minutes.',
      'Dissolve the brown sugar and drink while warm; the ginger slices may be eaten.'
    ],
    tip: 'One cup each morning (drink little after noon to avoid stirring heat). Keep the waist and feet warm, and soak the feet before bed.',
    warn: 'Not for yin deficiency with fire excess, a dry mouth or sore throat, or haemorrhoids with bleeding. Use longan with caution in pregnancy.'
  }
};
