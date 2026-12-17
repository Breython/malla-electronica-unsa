// Datos del Plan de Estudios 2025, SAA UNSA, 16-12-2026.
// prq contiene IDs de grupos; officialPrq y lab.prq preservan los códigos del SAA.
export const planDeEstudios = [
  {
    "id": "2501101",
    "label": "Metodología del trabajo académico",
    "sem": 1,
    "credits": 2,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501102",
    "label": "Introducción a la ingeniería electrónica",
    "sem": 1,
    "credits": 2,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501103",
    "label": "CAD para sistemas electrónicos e instrumentación",
    "sem": 1,
    "credits": 3,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501104",
    "label": "Cálculo I",
    "sem": 1,
    "credits": 4,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501107",
    "label": "Estadística y modelos probabilísticos",
    "sem": 1,
    "credits": 2,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501176",
    "label": "Programación para electrónica I",
    "sem": 1,
    "credits": 3,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": [],
    "lab": {
      "id": "2501174",
      "label": "Laboratorio de programación para electrónica I",
      "sem": 1,
      "credits": 1,
      "component": "D",
      "prq": [],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2501177",
    "label": "Física I (mecánica)",
    "sem": 1,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": [],
    "lab": {
      "id": "2501175",
      "label": "Laboratorio de física I (mecánica)",
      "sem": 1,
      "credits": 1,
      "component": "F",
      "prq": [],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2501208",
    "label": "Lingüística, comprensión y redacción académica",
    "sem": 2,
    "credits": 3,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501209",
    "label": "Realidad nacional",
    "sem": 2,
    "credits": 2,
    "component": "E",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501210",
    "label": "Álgebra lineal",
    "sem": 2,
    "credits": 4,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501211",
    "label": "Cálculo II",
    "sem": 2,
    "credits": 4,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2501104"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2501104"
    ]
  },
  {
    "id": "2501213",
    "label": "Inglés básico",
    "sem": 2,
    "credits": 2,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2501287",
    "label": "Programación para electrónica II",
    "sem": 2,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2501176",
      "2501174"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2501176"
    ],
    "lab": {
      "id": "2501286",
      "label": "Laboratorio de programación para electrónica II",
      "sem": 2,
      "credits": 1,
      "component": "F",
      "prq": [
        "2501176",
        "2501174"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2501288",
    "label": "Física II (electricidad y magnetismo)",
    "sem": 2,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2501177",
      "2501175"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2501177"
    ],
    "lab": {
      "id": "2501276",
      "label": "Laboratorio de física II (electricidad y magnetismo)",
      "sem": 2,
      "credits": 1,
      "component": "F",
      "prq": [
        "2501177",
        "2501175"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2502115",
    "label": "Fundamentos de la ciencia de datos",
    "sem": 3,
    "credits": 2,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2502116",
    "label": "Química para control de procesos",
    "sem": 3,
    "credits": 2,
    "component": "D",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": [],
    "lab": {
      "id": "2502177",
      "label": "Laboratorio de química para control de procesos",
      "sem": 3,
      "credits": 1,
      "component": "D",
      "prq": [],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2502117",
    "label": "Ciudadanía e interculturalidad",
    "sem": 3,
    "credits": 2,
    "component": "E",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2502118",
    "label": "Matemáticas discretas",
    "sem": 3,
    "credits": 4,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2501210"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2501210"
    ]
  },
  {
    "id": "2502119",
    "label": "Ecuaciones diferenciales",
    "sem": 3,
    "credits": 4,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2501211"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2501211"
    ]
  },
  {
    "id": "2502120",
    "label": "Física III (fluidos y termodinámica)",
    "sem": 3,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2501288",
      "2501276"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2501288"
    ],
    "lab": {
      "id": "2502178",
      "label": "Laboratorio de física III (fluidos y termodinámica)",
      "sem": 3,
      "credits": 1,
      "component": "F",
      "prq": [
        "2501288",
        "2501276"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2502121",
    "label": "Circuitos eléctricos I",
    "sem": 3,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2501288",
      "2501276"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2501288"
    ],
    "lab": {
      "id": "2502179",
      "label": "Laboratorio de circuitos eléctricos I",
      "sem": 3,
      "credits": 1,
      "component": "F",
      "prq": [
        "2501288",
        "2501276"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2502222",
    "label": "Ecología y conservación ambiental",
    "sem": 4,
    "credits": 3,
    "component": "E",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2502223",
    "label": "Matemática aplicada a la ingeniería",
    "sem": 4,
    "credits": 4,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502119",
      "2502118"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502119",
      "2502118"
    ]
  },
  {
    "id": "2502224",
    "label": "Física IV (ondas y ópticas)",
    "sem": 4,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502120",
      "2502178"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502120"
    ],
    "lab": {
      "id": "2502280",
      "label": "Laboratorio de física IV (ondas y ópticas)",
      "sem": 4,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502120",
        "2502178"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2502225",
    "label": "Circuitos eléctricos II",
    "sem": 4,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502121",
      "2502179"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502121"
    ],
    "lab": {
      "id": "2502281",
      "label": "Laboratorio de circuitos eléctricos II",
      "sem": 4,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502121",
        "2502179"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2502226",
    "label": "Electrónica digital",
    "sem": 4,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502121",
      "2502115",
      "2502179"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502121",
      "2502115"
    ],
    "lab": {
      "id": "2502287",
      "label": "Laboratorio de electrónica digital",
      "sem": 4,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502121",
        "2502179",
        "2502115"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2502227",
    "label": "Circuitos electrónicos I",
    "sem": 4,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502121",
      "2502179"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502121"
    ],
    "lab": {
      "id": "2502282",
      "label": "Laboratorio de circuitos electrónicos I",
      "sem": 4,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502121",
        "2502179"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503128",
    "label": "Ética general y deontología",
    "sem": 5,
    "credits": 2,
    "component": "E",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2503129",
    "label": "Campos electromagnéticos",
    "sem": 5,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502224",
      "2502280"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502224"
    ]
  },
  {
    "id": "2503130",
    "label": "Teoría de control I",
    "sem": 5,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502223"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502223"
    ],
    "lab": {
      "id": "2503183",
      "label": "Laboratorio de teoría de control I",
      "sem": 5,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502223"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503131",
    "label": "Máquinas eléctricas",
    "sem": 5,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502225",
      "2502281"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502225"
    ],
    "lab": {
      "id": "2503184",
      "label": "Laboratorio de máquinas eléctricas",
      "sem": 5,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502225",
        "2502281"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503132",
    "label": "Instalaciones eléctricas industriales",
    "sem": 5,
    "credits": 1,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502225",
      "2502281"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502225"
    ],
    "lab": {
      "id": "2503185",
      "label": "Laboratorio de instalaciones eléctricas industriales",
      "sem": 5,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502225",
        "2502281"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503133",
    "label": "Sistemas basados en microcontrolador",
    "sem": 5,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502226",
      "2502287"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502226"
    ],
    "lab": {
      "id": "2503188",
      "label": "Laboratorio de sistemas basados en microcontrolador",
      "sem": 5,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502226",
        "2502287"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503134",
    "label": "Circuitos electrónicos II",
    "sem": 5,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2502227",
      "2502282"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2502227"
    ],
    "lab": {
      "id": "2503189",
      "label": "Laboratorio de circuitos electrónicos II",
      "sem": 5,
      "credits": 1,
      "component": "F",
      "prq": [
        "2502227",
        "2502282"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503235",
    "label": "Procesos estocásticos para sistemas electrónicos",
    "sem": 6,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503129"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503129"
    ]
  },
  {
    "id": "2503236",
    "label": "Teoría de control II",
    "sem": 6,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503130",
      "2503183"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503130"
    ],
    "lab": {
      "id": "2503290",
      "label": "Laboratorio de teoría de control II",
      "sem": 6,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503130",
        "2503183"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503237",
    "label": "Accionamientos eléctricos",
    "sem": 6,
    "credits": 2,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503131",
      "2503132",
      "2503184",
      "2503185"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503131",
      "2503132"
    ],
    "lab": {
      "id": "2503291",
      "label": "Laboratorio de accionamientos eléctricos",
      "sem": 6,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503131",
        "2503184",
        "2503132",
        "2503185"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503238",
    "label": "Inteligencia artificial en electrónica",
    "sem": 6,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503133",
      "2502115",
      "2503188"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503133",
      "2502115"
    ],
    "lab": {
      "id": "2503292",
      "label": "Laboratorio de inteligencia artificial en electrónica",
      "sem": 6,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503133",
        "2503188",
        "2502115"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503239",
    "label": "Circuitos electrónicos III",
    "sem": 6,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503134",
      "2503189"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503134"
    ],
    "lab": {
      "id": "2503293",
      "label": "Laboratorio de circuitos electrónicos III",
      "sem": 6,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503134",
        "2503189"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2503240",
    "label": "Arquitectura de computadoras",
    "sem": 6,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": true,
    "officialPrq": [
      "2503133",
      "2503188"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503133"
    ],
    "lab": {
      "id": "2503294",
      "label": "Laboratorio de arquitectura de computadoras",
      "sem": 6,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503133",
        "2503188"
      ],
      "minCredits": 0,
      "elective": true
    }
  },
  {
    "id": "2503241",
    "label": "Formulación y gestión de proyectos",
    "sem": 6,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": true,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2503242",
    "label": "Seguridad industrial e higiene ocupacional",
    "sem": 6,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": true,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2504143",
    "label": "Políticas públicas y anticorrupción",
    "sem": 7,
    "credits": 3,
    "component": "E",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2504144",
    "label": "Sistemas de telecomunicaciones",
    "sem": 7,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503235",
      "2503239",
      "2503293"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503235",
      "2503239"
    ],
    "lab": {
      "id": "2504195",
      "label": "Laboratorio de sistemas de telecomunicaciones",
      "sem": 7,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503235",
        "2503239",
        "2503293"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2504145",
    "label": "Sistemas de control en tiempo discreto",
    "sem": 7,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503236",
      "2503290"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503236"
    ],
    "lab": {
      "id": "2504196",
      "label": "Laboratorio de sistemas de control en tiempo discreto",
      "sem": 7,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503236",
        "2503290"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2504146",
    "label": "Instrumentación, sensores y actuadores",
    "sem": 7,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503237",
      "2503291"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503237"
    ],
    "lab": {
      "id": "2504197",
      "label": "Laboratorio de instrumentación, sensores y actuadores",
      "sem": 7,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503237",
        "2503291"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2504147",
    "label": "Microelectrónica",
    "sem": 7,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2503238",
      "2503292"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503238"
    ],
    "lab": {
      "id": "2504198",
      "label": "Laboratorio de microelectrónica",
      "sem": 7,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503238",
        "2503292"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2504148",
    "label": "Tecnología electrónica en la generación de energías renovables",
    "sem": 7,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": true,
    "officialPrq": [
      "2503237",
      "2503238",
      "2503292",
      "2503291"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503237",
      "2503238"
    ],
    "lab": {
      "id": "2504199",
      "label": "Laboratorio de tecnología electrónica en la generación de energías renovables",
      "sem": 7,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503237",
        "2503291",
        "2503238",
        "2503292"
      ],
      "minCredits": 0,
      "elective": true
    }
  },
  {
    "id": "2504149",
    "label": "Ingeniería biomédica",
    "sem": 7,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": true,
    "officialPrq": [
      "2503239",
      "2503293"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2503239"
    ],
    "lab": {
      "id": "2504150",
      "label": "Laboratorio de ingeniería biomédica",
      "sem": 7,
      "credits": 1,
      "component": "F",
      "prq": [
        "2503239",
        "2503293"
      ],
      "minCredits": 0,
      "elective": true
    }
  },
  {
    "id": "2504250",
    "label": "Desarrollo emocional, gestión de conflictos y liderazgo",
    "sem": 8,
    "credits": 3,
    "component": "E",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2504251",
    "label": "Sistemas de control avanzado",
    "sem": 8,
    "credits": 3,
    "component": "G",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2504145",
      "2504196"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2504145"
    ],
    "lab": {
      "id": "2504258",
      "label": "Laboratorio de sistemas de control avanzado",
      "sem": 8,
      "credits": 1,
      "component": "G",
      "prq": [
        "2504145",
        "2504196"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2504252",
    "label": "Selección y programación de PLC",
    "sem": 8,
    "credits": 3,
    "component": "G",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2504146",
      "2503237",
      "2503291",
      "2504197"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2504146",
      "2503237"
    ],
    "lab": {
      "id": "2504259",
      "label": "Laboratorio de selección y programación de PLC",
      "sem": 8,
      "credits": 1,
      "component": "G",
      "prq": [
        "2504146",
        "2504197",
        "2503237",
        "2503291"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2504253",
    "label": "Electrónica de potencia y electrónica industrial",
    "sem": 8,
    "credits": 2,
    "component": "G",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2504146",
      "2504197"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2504146"
    ],
    "lab": {
      "id": "2504260",
      "label": "Laboratorio de electrónica de potencia y electrónica industrial",
      "sem": 8,
      "credits": 1,
      "component": "G",
      "prq": [
        "2504146",
        "2504197"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2504254",
    "label": "Procesamiento digital de señales",
    "sem": 8,
    "credits": 3,
    "component": "G",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2504147",
      "2504198"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2504147"
    ],
    "lab": {
      "id": "2504261",
      "label": "Laboratorio de procesamiento digital de señales",
      "sem": 8,
      "credits": 1,
      "component": "G",
      "prq": [
        "2504147",
        "2504198"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2504255",
    "label": "Mecanismos y robótica",
    "sem": 8,
    "credits": 2,
    "component": "F",
    "minCredits": 0,
    "elective": true,
    "officialPrq": [
      "2504145",
      "2504196"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2504145"
    ],
    "lab": {
      "id": "2504262",
      "label": "Laboratorio de mecanismos y robótica",
      "sem": 8,
      "credits": 1,
      "component": "F",
      "prq": [
        "2504145",
        "2504196"
      ],
      "minCredits": 0,
      "elective": true
    }
  },
  {
    "id": "2504256",
    "label": "Tópicos de cálculo avanzado",
    "sem": 8,
    "credits": 3,
    "component": "F",
    "minCredits": 0,
    "elective": true,
    "officialPrq": [],
    "officialMinCredits": 0,
    "prq": []
  },
  {
    "id": "2504257",
    "label": "Líneas de transmisión y antenas",
    "sem": 8,
    "credits": 2,
    "component": "F",
    "minCredits": 0,
    "elective": false,
    "officialPrq": [
      "2504144",
      "2503134",
      "2504195",
      "2503189"
    ],
    "officialMinCredits": 0,
    "prq": [
      "2504144",
      "2503134"
    ],
    "lab": {
      "id": "2504263",
      "label": "Laboratorio de líneas de transmisión y antenas",
      "sem": 8,
      "credits": 1,
      "component": "F",
      "prq": [
        "2504144",
        "2504195",
        "2503134",
        "2503189"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2505158",
    "label": "Introducción a la metodología de la investigación científica",
    "sem": 9,
    "credits": 3,
    "component": "D",
    "minCredits": 155,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 155,
    "prq": []
  },
  {
    "id": "2505159",
    "label": "Control de procesos",
    "sem": 9,
    "credits": 3,
    "component": "G",
    "minCredits": 155,
    "elective": false,
    "officialPrq": [
      "2504251",
      "2504258"
    ],
    "officialMinCredits": 155,
    "prq": [
      "2504251"
    ],
    "lab": {
      "id": "2505166",
      "label": "Laboratorio de control de procesos",
      "sem": 9,
      "credits": 1,
      "component": "G",
      "prq": [
        "2504251",
        "2504258"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2505160",
    "label": "Comunicación y supervisión de PLC",
    "sem": 9,
    "credits": 3,
    "component": "G",
    "minCredits": 155,
    "elective": false,
    "officialPrq": [
      "2504252",
      "2504259"
    ],
    "officialMinCredits": 155,
    "prq": [
      "2504252"
    ],
    "lab": {
      "id": "2505167",
      "label": "Laboratorio de comunicación y supervisión de PLC",
      "sem": 9,
      "credits": 1,
      "component": "G",
      "prq": [
        "2504252",
        "2504259"
      ],
      "minCredits": 155,
      "elective": false
    }
  },
  {
    "id": "2505161",
    "label": "Sistemas de control electrohidráulico y neumático",
    "sem": 9,
    "credits": 2,
    "component": "G",
    "minCredits": 155,
    "elective": false,
    "officialPrq": [
      "2504253",
      "2504260"
    ],
    "officialMinCredits": 155,
    "prq": [
      "2504253"
    ],
    "lab": {
      "id": "2505168",
      "label": "Laboratorio de sistemas de control electrohidráulico y neumático",
      "sem": 9,
      "credits": 1,
      "component": "G",
      "prq": [
        "2504253",
        "2504260"
      ],
      "minCredits": 0,
      "elective": false
    }
  },
  {
    "id": "2505162",
    "label": "Procesamiento digital de imágenes",
    "sem": 9,
    "credits": 3,
    "component": "G",
    "minCredits": 155,
    "elective": false,
    "officialPrq": [
      "2504254",
      "2504261"
    ],
    "officialMinCredits": 155,
    "prq": [
      "2504254"
    ],
    "lab": {
      "id": "2505169",
      "label": "Laboratorio de procesamiento digital de imágenes",
      "sem": 9,
      "credits": 1,
      "component": "G",
      "prq": [
        "2504254",
        "2504261"
      ],
      "minCredits": 155,
      "elective": false
    }
  },
  {
    "id": "2505163",
    "label": "Comunicaciones inalámbricas",
    "sem": 9,
    "credits": 3,
    "component": "F",
    "minCredits": 155,
    "elective": true,
    "officialPrq": [
      "2504257",
      "2504263"
    ],
    "officialMinCredits": 155,
    "prq": [
      "2504257"
    ],
    "lab": {
      "id": "2505170",
      "label": "Laboratorio de comunicaciones inalámbricas",
      "sem": 9,
      "credits": 1,
      "component": "F",
      "prq": [
        "2504257",
        "2504263"
      ],
      "minCredits": 155,
      "elective": true
    }
  },
  {
    "id": "2505164",
    "label": "Tecnología de la ingeniería aeronáutica y espacial",
    "sem": 9,
    "credits": 2,
    "component": "F",
    "minCredits": 155,
    "elective": true,
    "officialPrq": [
      "2504251",
      "2504258"
    ],
    "officialMinCredits": 155,
    "prq": [
      "2504251"
    ],
    "lab": {
      "id": "2505171",
      "label": "Laboratorio de tecnología de la ingeniería aeronáutica y espacial",
      "sem": 9,
      "credits": 1,
      "component": "F",
      "prq": [
        "2504251",
        "2504258"
      ],
      "minCredits": 155,
      "elective": true
    }
  },
  {
    "id": "2505165",
    "label": "Redes de telecomunicaciones",
    "sem": 9,
    "credits": 2,
    "component": "F",
    "minCredits": 155,
    "elective": false,
    "officialPrq": [
      "2504257",
      "2504263"
    ],
    "officialMinCredits": 155,
    "prq": [
      "2504257"
    ],
    "lab": {
      "id": "2505172",
      "label": "Laboratorio de redes de telecomunicaciones",
      "sem": 9,
      "credits": 1,
      "component": "F",
      "prq": [
        "2504257",
        "2504263"
      ],
      "minCredits": 155,
      "elective": false
    }
  },
  {
    "id": "2505266",
    "label": "Comunicaciones ópticas",
    "sem": 10,
    "credits": 4,
    "component": "G",
    "minCredits": 175,
    "elective": false,
    "officialPrq": [
      "2505165",
      "2505172"
    ],
    "officialMinCredits": 175,
    "prq": [
      "2505165"
    ]
  },
  {
    "id": "2505267",
    "label": "Trabajo de investigación",
    "sem": 10,
    "credits": 4,
    "component": "G",
    "minCredits": 175,
    "elective": false,
    "officialPrq": [
      "2505158"
    ],
    "officialMinCredits": 175,
    "prq": [
      "2505158"
    ]
  },
  {
    "id": "2505268",
    "label": "Prácticas preprofesionales",
    "sem": 10,
    "credits": 2,
    "component": "G",
    "minCredits": 175,
    "elective": false,
    "officialPrq": [],
    "officialMinCredits": 175,
    "prq": []
  },
  {
    "id": "2505269",
    "label": "Instrumentación y control de sistemas de aire acondicionado y refrigeración",
    "sem": 10,
    "credits": 3,
    "component": "F",
    "minCredits": 175,
    "elective": true,
    "officialPrq": [
      "2505161",
      "2505168"
    ],
    "officialMinCredits": 175,
    "prq": [
      "2505161"
    ],
    "lab": {
      "id": "2505274",
      "label": "Laboratorio de instrumentación y control de sistemas de aire acondicionado y refrigeración",
      "sem": 10,
      "credits": 1,
      "component": "F",
      "prq": [
        "2505161",
        "2505168"
      ],
      "minCredits": 175,
      "elective": true
    }
  },
  {
    "id": "2505270",
    "label": "Ingeniería de sonido y acústica",
    "sem": 10,
    "credits": 3,
    "component": "F",
    "minCredits": 175,
    "elective": true,
    "officialPrq": [
      "2505162",
      "2505169"
    ],
    "officialMinCredits": 175,
    "prq": [
      "2505162"
    ],
    "lab": {
      "id": "2505275",
      "label": "Laboratorio de ingeniería de sonido y acústica",
      "sem": 10,
      "credits": 1,
      "component": "F",
      "prq": [
        "2505162",
        "2505169"
      ],
      "minCredits": 175,
      "elective": true
    }
  },
  {
    "id": "2505271",
    "label": "Fundamentos, arquitectura y normas de vehículos eléctricos",
    "sem": 10,
    "credits": 4,
    "component": "F",
    "minCredits": 175,
    "elective": true,
    "officialPrq": [
      "2505161",
      "2505168"
    ],
    "officialMinCredits": 175,
    "prq": [
      "2505161"
    ]
  },
  {
    "id": "2505272",
    "label": "Legislación industrial, laboral y tributaria",
    "sem": 10,
    "credits": 3,
    "component": "F",
    "minCredits": 175,
    "elective": true,
    "officialPrq": [
      "2505158"
    ],
    "officialMinCredits": 175,
    "prq": [
      "2505158"
    ]
  },
  {
    "id": "2505273",
    "label": "Gestión empresarial",
    "sem": 10,
    "credits": 3,
    "component": "F",
    "minCredits": 175,
    "elective": true,
    "officialPrq": [
      "2505158"
    ],
    "officialMinCredits": 175,
    "prq": [
      "2505158"
    ]
  }
];
