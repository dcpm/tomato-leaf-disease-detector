// Information shown for each class the model can recognize.
// Keys are the PlantVillage folder names, the same keys the backend returns.
export const DISEASES = {
  Tomato___Bacterial_spot: {
    name: 'Bacterial spot',
    type: 'Bacterial',
    cause: 'Caused by Xanthomonas bacteria.',
    symptoms:
      'Small, dark brown to black, water-soaked spots on the leaves, sometimes with a yellow halo. Spots can merge, and badly infected leaves turn yellow and fall off.',
    tips: [
      'Use disease-free seeds and transplants.',
      'Water at the base of the plant and avoid working with wet plants.',
      'Copper-based sprays can slow the spread.',
      'Remove infected plant debris and rotate crops.',
    ],
  },
  Tomato___Early_blight: {
    name: 'Early blight',
    type: 'Fungal',
    cause: 'Caused by the fungus Alternaria solani.',
    symptoms:
      'Brown spots with concentric rings (a "target" or bull\'s-eye pattern), usually surrounded by yellow tissue. It starts on the older, lower leaves.',
    tips: [
      'Remove infected lower leaves.',
      'Mulch the soil so rain does not splash spores onto the leaves.',
      'Water at the base and rotate crops every 2 to 3 years.',
      'Protective fungicides can help in wet seasons.',
    ],
  },
  Tomato___Late_blight: {
    name: 'Late blight',
    type: 'Water mold',
    cause: 'Caused by Phytophthora infestans, the same pathogen behind the Irish potato famine.',
    symptoms:
      'Large, irregular, greasy-looking grey-green to dark brown patches. In humid weather a white fuzzy growth appears on the underside. It spreads very fast and can kill a plant within days.',
    tips: [
      'Remove and bag infected plants right away; do not compost them.',
      'Keep the leaves dry and give plants space for air to flow.',
      'Use resistant varieties and protective fungicides in wet weather.',
    ],
  },
  Tomato___Leaf_Mold: {
    name: 'Leaf mold',
    type: 'Fungal',
    cause: 'Caused by the fungus Passalora fulva, mostly in greenhouses.',
    symptoms:
      'Pale green to yellow spots on the top of the leaf, with an olive-green to brown velvety mold underneath. It thrives in high humidity.',
    tips: [
      'Lower the humidity: ventilate and space plants out.',
      'Prune the lower leaves and avoid wetting the foliage.',
      'Grow resistant varieties.',
    ],
  },
  Tomato___Septoria_leaf_spot: {
    name: 'Septoria leaf spot',
    type: 'Fungal',
    cause: 'Caused by the fungus Septoria lycopersici.',
    symptoms:
      'Many small round spots with dark brown borders and grey or tan centres, often with tiny black dots in the middle. It starts on the lower leaves and moves up.',
    tips: [
      'Remove infected leaves as soon as you see them.',
      'Mulch, water at the base and rotate crops.',
      'Fungicides can protect healthy leaves.',
    ],
  },
  'Tomato___Spider_mites Two-spotted_spider_mite': {
    name: 'Spider mites',
    type: 'Pest',
    cause: 'Caused by the two-spotted spider mite (Tetranychus urticae), a tiny arachnid.',
    symptoms:
      'Tiny yellow or white speckles on the leaves, which later turn bronze or yellow and dry out. Fine webbing appears under the leaves when the infestation is heavy. Worst in hot, dry weather.',
    tips: [
      'Spray the leaves with a strong jet of water.',
      'Use insecticidal soap or horticultural oil.',
      'Encourage natural predators such as predatory mites.',
    ],
  },
  Tomato___Target_Spot: {
    name: 'Target spot',
    type: 'Fungal',
    cause: 'Caused by the fungus Corynespora cassiicola.',
    symptoms:
      'Brown spots with lighter centres and concentric rings, similar to early blight. Spots can merge and their centres may crack.',
    tips: [
      'Prune and space plants so air can flow.',
      'Avoid long periods of wet leaves.',
      'Remove crop debris after harvest and use fungicides if needed.',
    ],
  },
  Tomato___Tomato_Yellow_Leaf_Curl_Virus: {
    name: 'Yellow leaf curl virus',
    type: 'Viral',
    cause: 'Caused by Tomato yellow leaf curl virus (TYLCV), spread by whiteflies.',
    symptoms:
      'Leaves curl upward, stay small and have yellow edges. The plant is stunted, drops its flowers and produces little fruit.',
    tips: [
      'There is no cure: remove infected plants.',
      'Control whiteflies with insect netting and yellow sticky traps.',
      'Grow resistant varieties.',
    ],
  },
  Tomato___Tomato_mosaic_virus: {
    name: 'Mosaic virus',
    type: 'Viral',
    cause: 'Caused by Tomato mosaic virus (ToMV), spread by hands, tools and infected seeds.',
    symptoms:
      'A mottled pattern of light and dark green on the leaves (a "mosaic"). Leaves may be distorted, curled or fern-like, and the plant is stunted.',
    tips: [
      'There is no cure: remove infected plants.',
      'Wash your hands and disinfect tools after touching plants.',
      'Use certified seeds and resistant varieties.',
    ],
  },
  Tomato___healthy: {
    name: 'Healthy',
    type: 'Healthy',
    cause: 'No disease detected.',
    symptoms: 'An even green colour with no spots, mold, curling or mottling.',
    tips: [
      'Keep checking your plants every week.',
      'Water at the base of the plant and keep good spacing between plants.',
    ],
  },
}
