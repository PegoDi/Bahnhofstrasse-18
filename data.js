var APP_DATA = {
  "scenes": [
    {
      "id": "0-aussenbereich",
      "name": "Aussenbereich",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.2210518561234558,
        "pitch": 0.027402698474290332,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.34384833646999624,
          "pitch": 0.10187010073751068,
          "rotation": 0,
          "target": "1-treppenhaus"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-treppenhaus",
      "name": "Treppenhaus",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -2.7322450361915855,
        "pitch": 0.04225493380834067,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.8528684542986333,
          "pitch": 0.13892972797681757,
          "rotation": 0,
          "target": "2-schulzimmer-eingang"
        },
        {
          "yaw": -1.2902912638168367,
          "pitch": 0.5087467292588759,
          "rotation": 0,
          "target": "0-aussenbereich"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-schulzimmer-eingang",
      "name": "Schulzimmer Eingang",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": 0.47917748840802865,
        "pitch": 0.2308833796921803,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4879402456901545,
          "pitch": 0.3355937816361081,
          "rotation": 0,
          "target": "3-aufenthaltsbereich"
        },
        {
          "yaw": -1.8788036423964414,
          "pitch": 0.163608326298176,
          "rotation": 0,
          "target": "1-treppenhaus"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-aufenthaltsbereich",
      "name": "Aufenthaltsbereich",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.05951567531183066,
        "pitch": -0.031573795513462954,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.1016463504224987,
          "pitch": 0.18158976270144045,
          "rotation": 0,
          "target": "4-zimmeraufteilung"
        },
        {
          "yaw": -3.0150005783028497,
          "pitch": 0.282438089679232,
          "rotation": 0,
          "target": "2-schulzimmer-eingang"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-zimmeraufteilung",
      "name": "Zimmeraufteilung",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7928791780805913,
          "pitch": 0.11759659925163568,
          "rotation": 0,
          "target": "5-zimmerteil-links"
        },
        {
          "yaw": 0.6378489140614292,
          "pitch": 0.1443243075669418,
          "rotation": 0,
          "target": "6-zimmerteil-rechts"
        },
        {
          "yaw": 3.0555000142111854,
          "pitch": 0.38755217208129267,
          "rotation": 0,
          "target": "3-aufenthaltsbereich"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-zimmerteil-links",
      "name": "Zimmerteil links",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": 2.8398771920884958,
        "pitch": 0.03873717778470542,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.462452709669673,
          "pitch": 0.13619036059145273,
          "rotation": 0,
          "target": "4-zimmeraufteilung"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-zimmerteil-rechts",
      "name": "Zimmerteil rechts",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -2.1254909583834873,
        "pitch": -0.009429531969757932,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.6657056271171076,
          "pitch": 0.11408286989130545,
          "rotation": 0,
          "target": "4-zimmeraufteilung"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
