// Written by website_tools/build_simple.py. Do not edit by hand.
window.GRIDFM = {
 "examples": [
  {
   "title": "Ultraviolet imaging as a follow-up",
   "photo": {
    "src": "photos/example-1.jpg",
    "w": 1600,
    "h": 1068,
    "strings": [
     {
      "box": [
       0.0,
       370.9,
       1138.5,
       845.8
      ],
      "shells": [
       {
        "cls": "broken",
        "box": [
         935.7,
         422.2,
         1057.2,
         587.3
        ]
       },
       {
        "cls": "good",
        "box": [
         794.7,
         425.4,
         938.7,
         650.1
        ]
       },
       {
        "cls": "good",
        "box": [
         677.9,
         456.5,
         825.8,
         676.8
        ]
       },
       {
        "cls": "good",
        "box": [
         560.4,
         480.8,
         710.4,
         706.9
        ]
       },
       {
        "cls": "good",
        "box": [
         440.6,
         506.2,
         595.4,
         731.2
        ]
       },
       {
        "cls": "good",
        "box": [
         327.7,
         531.9,
         475.1,
         759.0
        ]
       },
       {
        "cls": "good",
        "box": [
         198.3,
         556.1,
         355.1,
         782.0
        ]
       },
       {
        "cls": "good",
        "box": [
         80.9,
         583.1,
         227.0,
         812.0
        ]
       },
       {
        "cls": "good",
        "box": [
         0.0,
         619.0,
         110.3,
         836.7
        ]
       }
      ]
     },
     {
      "box": [
       1236.2,
       509.3,
       1522.0,
       1066.1
      ],
      "shells": [
       {
        "cls": "flashover",
        "box": [
         1288.3,
         522.0,
         1514.5,
         683.5
        ]
       },
       {
        "cls": "good",
        "box": [
         1279.5,
         645.4,
         1504.9,
         766.4
        ]
       },
       {
        "cls": "good",
        "box": [
         1272.9,
         729.0,
         1500.5,
         850.6
        ]
       },
       {
        "cls": "good",
        "box": [
         1263.1,
         812.8,
         1489.2,
         932.0
        ]
       },
       {
        "cls": "good",
        "box": [
         1256.2,
         893.1,
         1482.2,
         1017.3
        ]
       },
       {
        "cls": "good",
        "box": [
         1247.6,
         977.3,
         1472.0,
         1066.9
        ]
       }
      ]
     }
    ]
   },
   "material": "Porcelain",
   "question": "What does ultraviolet corona imaging show on a string with surface discharge, and when is it the right follow-up here?",
   "finding": [
    "Strings are numbered from left to right.",
    "String 1: broken or missing shell, 1 detected. The photograph establishes this. How much strength the string keeps is a question for the line's design, not for the image.",
    "String 2: flashover marking, 1 detected. The marking is established by the photograph. Its cause and whether it will recur are not: they need the line fault records for that circuit.",
    "No visible defect is not evidence of a sound string. On porcelain, a photograph cannot show punctured disc and active discharge. Settling that needs electric-field measurement on the string, infrared thermography taken under load and daylight-corona ultraviolet imaging.",
    "The detector also misses broken shells. On photographs it never saw, it flagged 79% of the strings that had one and called 19% of them no visible defect."
   ],
   "sources": [
    {
     "citation": "reviewed answer q-active-discharge-any-001, grounded in CIGRE CSE N°40 (2026)",
     "text": "Q: Is there corona or partial discharge activity on this insulator string?\nA: A visible-light photograph cannot show discharge at all; corona is invisible in RGB by definition. It is detected with a daylight-corona ultraviolet camera during a pass along the line, ideally at the same loading, and even that only captures activity present at the moment of the pass. Absence in the still says nothing either way."
    },
    {
     "citation": "reviewed answer q-esc-modality-uv-negative-001, grounded in project-taxonomy",
     "text": "Q: We flew an ultraviolet pass over the string and saw no corona. Can we record that there is no discharge activity?\nA: No. Ultraviolet imaging is the only modality that sees discharge at all, but it detects activity at the time of the pass. An intermittent source, and discharge driven by wetting or pollution is often intermittent, can simply not be active while you fly. A negative ultraviolet result means no activity was observed during that pass, which is what should be recorded, not that the string is free of discharge. The same modality also says nothing about the cause of any activity it does see."
    },
    {
     "citation": "CIGRE CSE N°40 (2026), p. 6",
     "text": "2.1.3. UV   inspection\nA UV-camera operates in the ultraviolet spectrum and will reveal corona discharges. It can  reveal  mostly  external,  but  also  internal  issues  with  the  insulator.  Corona discharges  are  visible  to  the  human  eye,  if  severe.  However,  the  sunlight  will  mask them  during  the  day,  and  corona  is  only  visible  in  dark  laboratories  or  during  the night.  Modern  daylight  UV-cameras  will  overlay  the  discharges  with  a  visual  sensor pinpointing  the  source  of  discharges  with  good  accuracy.  It  is  a  valuable  tool  for identifying flaws in the design of protective devices. It can also be used to find internal damages in insulators, but with lower hit rate than IR. This is due to following:\n- If an internal defect causes localized degradation or carbonization of the dielectric, making it (semi-)conductive, it can distort the local electric field. This distortion may elevate  the  electric  field  at  the  surface  of  the  housing  material  beyond  the breakdown  strength  of  air,  potentially  resulting  in  visible  corona  or  surface discharges near the defect.\n- Discharges  originating  from  metal  surfaces  are  significantly  more  intense  than surface  discharges  on  insulators.  As  a  result,  improperly  positioned  protective devices can obscure corona discharges caused by internal defects.\n- Corona discharges are generally visible only when there is a clear line of sight, i.e. if a puncture is on the opposite side of the insulator from the operator the photons will not reach the camera sensor and visualise the discharges.\nMoreover,  the  presence  of  poor  electric  field  grading  on  an  insulator  does  not guarantee  the  visibility  of  discharges  in  dry  air.  This  is  especially  relevant  when comparing observations made  by UV cameras under different environmental conditions. For instance, Figure 2 illustrates how discharge visibility can vary between humid (no precipitation) and dry weather."
    },
    {
     "citation": "CIGRE CSE N°28, p. 9",
     "text": "The figure is a photograph showing a high-voltage overhead line insulator. The insulator appears to be made of porcelain, and there is a visible flashover marking on the surface. The photograph captures the insulator in a damaged state, with the upper part of the insulator seemingly broken off, exposing the internal core rod. Printed caption: Figure 6 - Examples   of UV scans of the insulators which were later removed   from OHLs. Left: corona detected in the area where corona ring is in proximity of insulator shed due to corona ring misalignment; right: corona captured on the live (HV) side of the corona ring"
    }
   ],
   "answer": "Ultraviolet imaging detects corona discharges, but it only can reveal activity at the time of the pass [2]. A negative ultraviolet result means no activity was observed during that pass, which is what should be recorded [2]. The rest of the question is not settled by the finding or the sources held here."
  },
  {
   "title": "Is the string OK?",
   "photo": {
    "src": "photos/example-2.jpg",
    "w": 1600,
    "h": 1067,
    "strings": [
     {
      "box": [
       768.2,
       32.3,
       965.7,
       875.7
      ],
      "shells": [
       {
        "cls": "flashover",
        "box": [
         835.2,
         33.9,
         962.5,
         118.6
        ]
       },
       {
        "cls": "good",
        "box": [
         830.1,
         115.0,
         957.4,
         181.9
        ]
       },
       {
        "cls": "good",
        "box": [
         824.9,
         179.5,
         951.2,
         244.3
        ]
       },
       {
        "cls": "good",
        "box": [
         819.3,
         241.1,
         946.6,
         307.6
        ]
       },
       {
        "cls": "good",
        "box": [
         815.2,
         303.5,
         940.3,
         368.3
        ]
       },
       {
        "cls": "good",
        "box": [
         810.1,
         366.4,
         934.8,
         431.8
        ]
       },
       {
        "cls": "good",
        "box": [
         804.9,
         429.1,
         931.3,
         492.4
        ]
       },
       {
        "cls": "broken",
        "box": [
         798.5,
         491.9,
         927.6,
         550.9
        ]
       },
       {
        "cls": "good",
        "box": [
         795.0,
         547.5,
         921.0,
         616.0
        ]
       },
       {
        "cls": "broken",
        "box": [
         805.4,
         616.2,
         915.9,
         679.2
        ]
       },
       {
        "cls": "good",
        "box": [
         785.4,
         677.0,
         911.8,
         739.2
        ]
       },
       {
        "cls": "good",
        "box": [
         781.0,
         738.0,
         905.8,
         801.1
        ]
       },
       {
        "cls": "good",
        "box": [
         776.1,
         798.3,
         899.7,
         863.6
        ]
       }
      ]
     }
    ]
   },
   "material": "Porcelain",
   "question": "So is the string OK?",
   "finding": [
    "String 1: broken or missing shell, 2 detected. The photograph establishes this. How much strength the string keeps is a question for the line's design, not for the image. String 1: flashover marking, 1 detected. The marking is established by the photograph. Its cause and whether it will recur are not: they need the line fault records for that circuit.",
    "No visible defect is not evidence of a sound string. On porcelain, a photograph cannot show punctured disc and active discharge. Settling that needs electric-field measurement on the string, infrared thermography taken under load and daylight-corona ultraviolet imaging.",
    "The detector also misses broken shells. On photographs it never saw, it flagged 79% of the strings that had one and called 19% of them no visible defect."
   ],
   "sources": [
    {
     "citation": "reviewed answer q-esc-modality-clear-a-string-001, grounded in project-taxonomy",
     "text": "Q: What would it actually take to clear this string as sound rather than as showing no visible defect?\nA: Three instruments beyond the camera, chosen by what is hiding. For a ceramic string the concern is a punctured unit, which needs an electric-field measurement on the string or an infrared pass under load. For a composite unit the concerns are the end-fitting seal and the core, which need infrared under load or ultraviolet. Hydrophobicity, on composite only, needs an on-site spray test in the hand. Discharge activity, on any material, needs ultraviolet. That is why no-defect-observed is the strongest thing an image pass can return: clearing a string is a different exercise with a different cost, and hands-on work usually needs an outage, which is why it is reserved for findings no remote modality settles."
    },
    {
     "citation": "reviewed answer q-hardware-wear-coupling-001, grounded in project-taxonomy",
     "text": "Q: Is the ball-and-socket coupling on this string worn?\nA: A missing split pin would be visible in a good still and is worth checking for, but wear inside a ball-and-socket coupling is not: it needs the coupling in hand, a hands-on inspection by a crew. Report only what is visible at the coupling."
    },
    {
     "citation": "reviewed answer q-no-defect-sound-porcelain-001, grounded in project-taxonomy",
     "text": "Q: No defects are visible on this porcelain string in the drone photo. Can we record it as healthy?\nA: Record it as no visible defect, not as healthy. The findings that matter most on porcelain are the ones a photograph cannot show, above all a punctured disc, which looks intact. Sound is a conclusion for an electrical pass on the string, not for a still: CIGRE TB 919 gives visual inspection, infrared and ultraviolet inspection and electric field measurement as the established methods for porcelain cap-and-pin sets, and records that electric-field probes detect all conductive and semi conductive defects. The photograph supports none of that."
    },
    {
     "citation": "reviewed answer q-cl-no-defect-001, grounded in project-taxonomy",
     "text": "Q: The photograph shows nothing wrong with this string. What do I record?\nA: Record no defect observed, and use exactly that wording rather than sound, healthy or good. The class is deliberately treated as only partially decidable: absence of a visible defect is not evidence of a sound unit, because the entire not-decidable set is invisible in an image. A punctured porcelain disc, a failed end-fitting seal, internal core degradation, lost hydrophobicity and active discharge all photograph as nothing wrong. If the question being asked is whether the unit is sound rather than whether anything is visible, that needs an electric-field or infrared check on ceramic, infrared or ultraviolet on composite, and a hands-on spray test for hydrophobicity."
    }
   ],
   "answer": "No visible defect is not evidence of a sound string. A photograph cannot show punctured discs or active discharge, which require electric-field measurement, infrared thermography under load, or daylight-corona ultraviolet imaging to settle. The rest of the question is not settled by the finding or the sources held here."
  },
  {
   "title": "Two broken shells",
   "photo": {
    "src": "photos/example-3.jpg",
    "w": 1600,
    "h": 1200,
    "strings": [
     {
      "box": [
       843.6,
       0.0,
       1132.2,
       1198.4
      ],
      "shells": [
       {
        "cls": "good",
        "box": [
         894.3,
         39.9,
         1111.4,
         154.0
        ]
       },
       {
        "cls": "good",
        "box": [
         894.1,
         148.3,
         1108.8,
         258.6
        ]
       },
       {
        "cls": "broken",
        "box": [
         885.5,
         257.6,
         1102.2,
         357.4
        ]
       },
       {
        "cls": "good",
        "box": [
         885.9,
         355.9,
         1096.6,
         468.2
        ]
       },
       {
        "cls": "good",
        "box": [
         880.8,
         462.3,
         1093.0,
         573.9
        ]
       },
       {
        "cls": "good",
        "box": [
         877.6,
         565.0,
         1087.3,
         673.1
        ]
       },
       {
        "cls": "good",
        "box": [
         872.2,
         665.5,
         1081.5,
         775.3
        ]
       },
       {
        "cls": "good",
        "box": [
         869.6,
         768.0,
         1078.9,
         873.4
        ]
       },
       {
        "cls": "broken",
        "box": [
         864.3,
         871.7,
         1073.1,
         967.2
        ]
       },
       {
        "cls": "good",
        "box": [
         862.6,
         968.2,
         1066.9,
         1073.9
        ]
       },
       {
        "cls": "good",
        "box": [
         858.1,
         1069.4,
         1060.5,
         1174.2
        ]
       }
      ]
     }
    ]
   },
   "material": "Porcelain",
   "question": "How much strength does this string keep with two broken shells?",
   "finding": [
    "String 1: broken or missing shell, 2 detected. The photograph establishes this. How much strength the string keeps is a question for the line's design, not for the image.",
    "No visible defect is not evidence of a sound string. On porcelain, a photograph cannot show punctured disc and active discharge. Settling that needs electric-field measurement on the string, infrared thermography taken under load and daylight-corona ultraviolet imaging.",
    "The detector also misses broken shells. On photographs it never saw, it flagged 79% of the strings that had one and called 19% of them no visible defect."
   ],
   "sources": [
    {
     "citation": "reviewed answer q-cl-broken-glass-shell-001, grounded in project-taxonomy",
     "text": "Q: One unit in this glass string is shattered and only the metal remains. What defect class is that?\nA: Broken or missing shell. The class covers both the shattered unit and a unit gone altogether, and on toughened glass it is fully decidable from the still: the shattering is visible and the cap, pin and cement stub stay on the string. Record the class and the number of affected units in the string; how much remaining strength that leaves is a severity question, not a classification one. CIGRE TB 306 is held now, but it does not govern this call: it decides what to check and when to replace from units taken off the line and tested, and it puts the determination of specific failure mechanisms with specialised laboratories. Classification from an image is not its subject, so the class here is still the project's own, awaiting a line engineer's confirmation."
    },
    {
     "citation": "reviewed answer q-cl-gunshot-001, grounded in project-taxonomy",
     "text": "Q: A unit has a clean conical hole with radiating cracks. What class?\nA: Gunshot damage, applicable to all materials and mechanically decidable from a still. Classify it as present from the photograph. Whether the string that remains is still adequate is a severity question rather than an observation, and it depends on the number of units left intact and the design of that string, not on anything further the image can offer."
    },
    {
     "citation": "reviewed answer q-esc-modality-clear-a-string-001, grounded in project-taxonomy",
     "text": "Q: What would it actually take to clear this string as sound rather than as showing no visible defect?\nA: Three instruments beyond the camera, chosen by what is hiding. For a ceramic string the concern is a punctured unit, which needs an electric-field measurement on the string or an infrared pass under load. For a composite unit the concerns are the end-fitting seal and the core, which need infrared under load or ultraviolet. Hydrophobicity, on composite only, needs an on-site spray test in the hand. Discharge activity, on any material, needs ultraviolet. That is why no-defect-observed is the strongest thing an image pass can return: clearing a string is a different exercise with a different cost, and hands-on work usually needs an outage, which is why it is reserved for findings no remote modality settles."
    }
   ],
   "answer": "The photograph establishes that String 1 has a broken or missing shell, but how much strength the string retains is a question for the line's design, not for the image. No visible defect is not evidence of a sound string. The rest of the question is not settled by the finding or the sources held here."
  },
  {
   "title": "The cause of a flashover",
   "photo": {
    "src": "photos/example-4.jpg",
    "w": 1600,
    "h": 1067,
    "strings": [
     {
      "box": [
       256.2,
       393.1,
       724.6,
       794.3
      ],
      "shells": [
       {
        "cls": "good",
        "box": [
         651.3,
         401.9,
         721.4,
         478.7
        ]
       },
       {
        "cls": "good",
        "box": [
         619.4,
         428.1,
         691.3,
         505.6
        ]
       },
       {
        "cls": "good",
        "box": [
         588.5,
         454.1,
         659.6,
         532.7
        ]
       },
       {
        "cls": "good",
        "box": [
         555.0,
         480.7,
         627.7,
         558.4
        ]
       },
       {
        "cls": "good",
        "box": [
         523.4,
         506.8,
         594.8,
         585.5
        ]
       },
       {
        "cls": "good",
        "box": [
         491.3,
         532.5,
         562.7,
         612.4
        ]
       },
       {
        "cls": "good",
        "box": [
         460.3,
         558.9,
         532.2,
         637.5
        ]
       },
       {
        "cls": "good",
        "box": [
         427.2,
         585.7,
         501.2,
         663.4
        ]
       },
       {
        "cls": "good",
        "box": [
         394.6,
         611.7,
         469.4,
         690.1
        ]
       },
       {
        "cls": "good",
        "box": [
         362.8,
         636.9,
         434.7,
         716.7
        ]
       },
       {
        "cls": "good",
        "box": [
         328.7,
         663.7,
         403.3,
         742.4
        ]
       },
       {
        "cls": "good",
        "box": [
         296.9,
         689.5,
         369.7,
         768.7
        ]
       },
       {
        "cls": "good",
        "box": [
         263.3,
         717.2,
         337.4,
         795.0
        ]
       }
      ]
     },
     {
      "box": [
       682.0,
       401.4,
       815.5,
       907.8
      ],
      "shells": [
       {
        "cls": "flashover",
        "box": [
         721.5,
         422.1,
         811.2,
         491.7
        ]
       },
       {
        "cls": "good",
        "box": [
         719.8,
         478.6,
         809.6,
         527.4
        ]
       },
       {
        "cls": "good",
        "box": [
         715.9,
         515.7,
         806.6,
         566.2
        ]
       },
       {
        "cls": "good",
        "box": [
         713.1,
         551.7,
         803.5,
         602.0
        ]
       },
       {
        "cls": "good",
        "box": [
         710.9,
         587.6,
         801.2,
         637.9
        ]
       },
       {
        "cls": "good",
        "box": [
         706.9,
         623.1,
         797.8,
         674.3
        ]
       },
       {
        "cls": "good",
        "box": [
         704.8,
         659.6,
         795.1,
         708.9
        ]
       },
       {
        "cls": "good",
        "box": [
         703.4,
         695.2,
         792.9,
         744.7
        ]
       },
       {
        "cls": "good",
        "box": [
         700.4,
         731.1,
         789.9,
         782.9
        ]
       },
       {
        "cls": "good",
        "box": [
         698.8,
         768.2,
         788.4,
         818.4
        ]
       },
       {
        "cls": "good",
        "box": [
         697.3,
         804.4,
         786.6,
         854.3
        ]
       },
       {
        "cls": "good",
        "box": [
         699.6,
         843.8,
         788.3,
         892.5
        ]
       }
      ]
     },
     {
      "box": [
       839.5,
       80.2,
       1363.3,
       371.8
      ],
      "shells": [
       {
        "cls": "good",
        "box": [
         1294.8,
         81.5,
         1357.7,
         165.0
        ]
       },
       {
        "cls": "good",
        "box": [
         1259.0,
         98.4,
         1322.4,
         183.4
        ]
       },
       {
        "cls": "good",
        "box": [
         1223.9,
         115.6,
         1285.7,
         198.3
        ]
       },
       {
        "cls": "good",
        "box": [
         1187.1,
         133.1,
         1249.9,
         218.9
        ]
       },
       {
        "cls": "good",
        "box": [
         1149.8,
         150.3,
         1213.7,
         235.1
        ]
       },
       {
        "cls": "good",
        "box": [
         1115.1,
         167.8,
         1177.2,
         252.2
        ]
       },
       {
        "cls": "good",
        "box": [
         1078.3,
         183.9,
         1141.1,
         267.3
        ]
       },
       {
        "cls": "good",
        "box": [
         1043.1,
         200.5,
         1105.2,
         283.5
        ]
       },
       {
        "cls": "good",
        "box": [
         1005.8,
         216.4,
         1068.5,
         301.5
        ]
       },
       {
        "cls": "good",
        "box": [
         969.4,
         233.6,
         1032.9,
         318.5
        ]
       },
       {
        "cls": "good",
        "box": [
         931.7,
         250.2,
         996.1,
         336.1
        ]
       },
       {
        "cls": "good",
        "box": [
         897.2,
         266.1,
         958.2,
         351.1
        ]
       },
       {
        "cls": "good",
        "box": [
         856.1,
         282.5,
         923.2,
         366.3
        ]
       }
      ]
     }
    ]
   },
   "material": "Porcelain",
   "question": "What do I need to check to find the cause of the flashover on String 2?",
   "finding": [
    "Strings are numbered from left to right.",
    "String 1: no visible defect on the 13 shells read.",
    "String 2: flashover marking, 1 detected. The marking is established by the photograph. Its cause and whether it will recur are not: they need the line fault records for that circuit.",
    "String 3: no visible defect on the 13 shells read.",
    "No visible defect is not evidence of a sound string. On porcelain, a photograph cannot show punctured disc and active discharge. Settling that needs electric-field measurement on the string, infrared thermography taken under load and daylight-corona ultraviolet imaging.",
    "The detector also misses broken shells. On photographs it never saw, it flagged 79% of the strings that had one and called 19% of them no visible defect."
   ],
   "sources": [
    {
     "citation": "reviewed answer q-cl-flashover-marking-001, grounded in project-taxonomy",
     "text": "Q: The string shows burn tracks running across several units and onto the arcing horn. What class is that, and can you tell me what caused it?\nA: The class is flashover marking, and it applies to all three materials, on the shell, the shed, the end fitting or the arcing horn. The marking itself is decidable from the still. The cause and whether it will recur are not, and the gap there is not something another imaging modality closes: it needs the line fault records for that circuit and date. So classify the marking from the photograph, and take the cause from the fault history rather than from any instrument."
    },
    {
     "citation": "EPRI IDID v1.2 (US), p. 19",
     "text": "```markdown\n| Folder | Contents |\n|--------|----------|\n| Flashed | The folder contains a JSON file for labels and a subfolder with the images containing Insulator strings with Good and Flashover Damage insulator shell |\n| Broken | The folder contains a JSON file for labels and a subfolder with the images containing Insulator strings with Good and Broken insulator shells |\n```"
    },
    {
     "citation": "CIGRE CSE N°22 (2021), p. 24",
     "text": "Table 2 - Pollution parameters and flashover test results\nTable 2 - Pollution parameters and flashover test results"
    },
    {
     "citation": "CIGRE CSE N°40 (2026), p. 14",
     "text": "3.1. Poor electrical grading\nDuring an inspection, it was found that the transposition tension strings operating at 123  kV  lacked  proper  electric  field  grading  at  one  end.  In  such  configurations,  the insulators are equally stressed by high voltage from both ends, making equal electric field grading essential. This is illustrated in Figure 9. This leads to an excessively high electric field along the insulators on one side. A similar issue was observed with the 420 kV transposition tension strings, where continuous discharge activity occurred at one  end.  This  was  due  to  inadequately  dimensioned  protective  devices  at  that  end, which  were  designed  for  ground  potential  rather  than  the  actual  potential  at  that location, see Figure 10 and Figure 11.\nFigure 9 - Difference of protective devices at 123 kV transposition tension string marked with red   ovals\nFigure 10 - Difference of protective devices at 420 kV transposition tension string marked with red   ovals\nFigure 11 - Continuous discharge activity due to improper dimensioned   protective devices (intended for ground potential in a 420 kV string) at 420 kV transposition tension string\nTwo nearly identical designs of protective devices, installed in different regions and string configurations, yielded different performance outcomes. In one case, excessive electric field stress led to continuous discharge activity, resulting in turn in material loss and roughened lower end radius, which is shown in Figure 12. This observation confirms  a  need  for  correct  dimensioning  of  protective  devices  and  electric  field grading for each specific string configuration.\nFigure 12 - Difference in ageing and appearance at the lower radius of the same type of protective device due to different positionings of the insulators resulting in lower electric elds on the lower part of the protective device in V-string (left) compared   to tension string (right)"
    }
   ],
   "answer": "The cause of the flashover marking on String 2 cannot be settled from the still image alone; it requires the line fault records for that circuit [1]. The rest of the question is not settled by the finding or the sources held here."
  }
 ]
};
