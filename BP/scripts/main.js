import * as mc from "@minecraft/server";
import * as mui from "@minecraft/server-ui";
var w = mc.world,
  sy = mc.system,
  IS = mc.ItemStack,
  EDC = mc.EntityDamageCause,
  InputButton = mc.InputButton,
  ButtonState = mc.ButtonState,
  InputMode = mc.InputMode,
  IPC = mc.InputPermissionCategory,
  GameMode = mc.GameMode,
  CommandPermissionLevel = mc.CommandPermissionLevel,
  CustomCommandStatus = mc.CustomCommandStatus,
  StructureSaveMode = mc.StructureSaveMode,
  EquipmentSlot = mc.EquipmentSlot,
  MolangVariableMap = mc.MolangVariableMap,
  EntitySwingSource = mc.EntitySwingSource,
  WeatherType = mc.WeatherType,
  BlockPermutation = mc.BlockPermutation,
  LocationWaypoint = mc.LocationWaypoint,
  WaypointTexture = mc.WaypointTexture,
  BlockVolume = mc.BlockVolume,
  BiomeTypes = mc.BiomeTypes,
  ActionFormData = mui.ActionFormData,
  ModalFormData = mui.ModalFormData,
  MessageFormData = mui.MessageFormData;
var VER = {
  v: "1.6.0",
  n: "Flight Gear Update",
};
var UIT = {
  biplane: "Biplane",
  gyrodyne: "Gyrodyne",
  airship: "Airship",
  cargo_airship: "Cargo Airship",
  warship: "Warship",
  quadrocopter: "Quadrocopter",
  bamboo_hopper: "Bamboo Hopper",
};
var AC = {
  biplane: {
    cls: "airplane",
    size: [1.75, 0.85],
    zoom: 3,
    explode: true,
    sound: "propeller",
    start: "engine_start",
    reaction: 20,
    gui: "engine",
    adapt: true,
    interp: 10,
    fuelType: "fuel",
    underwater: false,
    dismountRot: 90,
    props: {
      engineSpeed: 0.0275,
      verticalSpeed: 0.0,
      yawSpeed: 5.0,
      pitchSpeed: 4.0,
      pushSpeed: 0.03,
      brakeFactor: 0.98,
      acceleration: 1.0,
      durability: 1.0,
      fireResistance: 0.0,
      fuel: 1.25,
      friction: 0.001,
      glideFactor: 0.05,
      lift: 0.15,
      rollFactor: 45.0,
      groundPitch: 4.0,
      stabilizer: 0.0,
      wind: 0.025,
      mass: 1.0,
      hud: -1.0,
      dials: -1.0,
      groundFriction: 0.85,
      waterFriction: 0.9,
      lavaFriction: 0.7,
      rotationDecay: 0.97,
      horizontalDecay: 0.995,
      verticalDecay: 0.995,
    },
    slots: {
      booster: [0],
      weapon: [1],
      banner: [2],
      upgrade: [3, 4, 5, 6],
      boiler: [7],
      inventory: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
    },
    invSize: 24,
    visibleSize: 24,
    holdSize: 0,
    mounts: [
      {
        ROTATING: [
          {
            x: 0,
            y: 0.9,
            z: -1.1875,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: true,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        FRONT: [
          {
            x: -1.0,
            y: 0.3375,
            z: 1.125,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 1.0,
            y: 0.3375,
            z: 1.125,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        DROP: [
          {
            x: -1.25,
            y: 0.3,
            z: 1.125,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 1.25,
            y: 0.3,
            z: 1.125,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
      },
    ],
    passengers: [
      [
        {
          x: 0.0,
          y: 0.375,
          z: -0.6,
        },
      ],
    ],
    boxes: [
      {
        width: 1.0,
        height: 0.7,
        x: 0.75,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 1.0,
        height: 0.7,
        x: 1.5,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 1.0,
        height: 0.7,
        x: 2.25,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 1.0,
        height: 0.7,
        x: 3.0,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 1.0,
        height: 0.7,
        x: 0.0,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 1.0,
        height: 0.7,
        x: -0.75,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 1.0,
        height: 0.7,
        x: -1.5,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 1.0,
        height: 0.7,
        x: -2.25,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 1.0,
        height: 0.7,
        x: -3.0,
        y: 0.65,
        z: 1.125,
      },
      {
        width: 0.8,
        height: 0.6,
        x: 0.0,
        y: 0.65,
        z: -1.0,
      },
      {
        width: 0.8,
        height: 0.6,
        x: 0.0,
        y: 0.65,
        z: -1.5,
      },
      {
        width: 0.6,
        height: 0.5,
        x: 0.0,
        y: 0.65,
        z: -2.0,
      },
      {
        width: 0.6,
        height: 0.5,
        x: 0.0,
        y: 0.65,
        z: -2.5,
      },
      {
        width: 1.2,
        height: 0.2,
        x: 0.0,
        y: 0.7,
        z: -2.6,
      },
    ],
    trails: [
      {
        x: -3.75,
        y: 0.25,
        z: 0.6,
        size: 0.15,
        rotate: 0.0,
        gray: 1.0,
        length: 40,
      },
      {
        x: 3.75,
        y: 0.25,
        z: 0.6,
        size: 0.15,
        rotate: 0.0,
        gray: 1.0,
        length: 40,
      },
    ],
    dyeable: false,
    ws: 2,
    pitchSound: 1.0,
  },
  gyrodyne: {
    cls: "gyrodyne",
    size: [1.3, 0.6],
    zoom: 2,
    explode: false,
    sound: "woosh",
    start: "woosh",
    reaction: 20,
    gui: "none",
    adapt: true,
    interp: 10,
    fuelType: "fat",
    underwater: false,
    dismountRot: 90,
    props: {
      engineSpeed: 0.3,
      verticalSpeed: 0.04,
      yawSpeed: 5.0,
      pitchSpeed: 5.0,
      pushSpeed: 0.3,
      brakeFactor: 0.95,
      acceleration: 1.0,
      durability: 1.0,
      fireResistance: 0.0,
      fuel: 1.0,
      friction: 0.015,
      glideFactor: 0.0,
      lift: 0.1,
      rollFactor: 30.0,
      groundPitch: 0.0,
      stabilizer: 0.3,
      wind: 0.05,
      mass: 4.0,
      hud: -1.0,
      dials: -1.0,
      groundFriction: 0.8,
      waterFriction: 0.9,
      lavaFriction: 0.7,
      rotationDecay: 0.97,
      horizontalDecay: 0.925,
      verticalDecay: 0.9,
    },
    slots: {
      weapon: [0],
      upgrade: [1, 2, 3],
      inventory: [
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
      ],
    },
    invSize: 22,
    visibleSize: 22,
    holdSize: 0,
    mounts: [
      {
        ROTATING: [
          {
            x: 0,
            y: 0.075,
            z: -1.0,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        FRONT: [
          {
            x: 0,
            y: 0.2,
            z: 1.375,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        DROP: [
          {
            x: -1.0,
            y: 0.23125,
            z: 0.0625,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 1.0,
            y: 0.23125,
            z: 0.0625,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
      },
    ],
    passengers: [
      [
        {
          x: 0.0,
          y: 0.125,
          z: 0.275,
        },
      ],
      [
        {
          x: 0.0,
          y: 0.125,
          z: 0.3,
        },
        {
          x: 0.0,
          y: 0.125,
          z: -0.6,
        },
      ],
    ],
    boxes: [
      {
        width: 1.0,
        height: 0.1,
        x: 1.0,
        y: 0.25,
        z: 0.125,
      },
      {
        width: 1.0,
        height: 0.1,
        x: 1.85,
        y: 0.25,
        z: 0.125,
      },
      {
        width: 1.0,
        height: 0.1,
        x: 0.0,
        y: 0.25,
        z: 0.125,
      },
      {
        width: 1.0,
        height: 0.1,
        x: -1.0,
        y: 0.25,
        z: 0.125,
      },
      {
        width: 1.0,
        height: 0.1,
        x: -1.85,
        y: 0.25,
        z: 0.125,
      },
      {
        width: 0.8,
        height: 0.4,
        x: 0.0,
        y: 0.2,
        z: 1.1,
      },
      {
        width: 0.4,
        height: 0.3,
        x: 0.0,
        y: 0.15,
        z: 1.6,
      },
      {
        width: 0.4,
        height: 0.3,
        x: 0.0,
        y: 0.15,
        z: 2.1,
      },
    ],
    trails: [],
    dyeable: false,
    ws: 2,
    pitchSound: 1.0,
  },
  airship: {
    cls: "airship",
    size: [1.5, 3.0],
    zoom: 5,
    explode: true,
    sound: "propeller_small",
    start: "engine_start",
    reaction: 50,
    gui: "engine",
    adapt: true,
    interp: 10,
    fuelType: "fuel",
    underwater: false,
    dismountRot: 90,
    props: {
      engineSpeed: 0.02,
      verticalSpeed: 0.025,
      yawSpeed: 5.0,
      pitchSpeed: 0.0,
      pushSpeed: 0.0,
      brakeFactor: 0.95,
      acceleration: 1.0,
      durability: 1.0,
      fireResistance: 0.0,
      fuel: 1.0,
      friction: 0.015,
      glideFactor: 0.0,
      lift: 0.1,
      rollFactor: 5.0,
      groundPitch: 0.0,
      stabilizer: 0.1,
      wind: 0.05,
      mass: 3.0,
      hud: -1.0,
      dials: -1.0,
      groundFriction: 0.5,
      waterFriction: 0.9,
      lavaFriction: 0.7,
      rotationDecay: 0.97,
      horizontalDecay: 0.97,
      verticalDecay: 0.925,
    },
    slots: {
      weapon: [0],
      upgrade: [1, 2, 3],
      banner: [4],
      dye: [5],
      boiler: [6],
      inventory: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
    },
    invSize: 23,
    visibleSize: 23,
    holdSize: 0,
    mounts: [
      {
        ROTATING: [
          {
            x: 0,
            y: 0.3875,
            z: 1.001,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        FRONT: [
          {
            x: -0.5,
            y: 0.375,
            z: 0.0,
            yaw: 0.0,
            pitch: 0.0,
            roll: 90,
            blocking: false,
            matrix: [[0.0, -1.0, 0.0], [1.0, 0.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 0.5,
            y: 0.375,
            z: 0.0,
            yaw: 0.0,
            pitch: 0.0,
            roll: -90,
            blocking: false,
            matrix: [[0.0, 1.0, 0.0], [-1.0, 0.0, -0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        DROP: [
          {
            x: -0.5,
            y: 0.375,
            z: 0.0,
            yaw: 0.0,
            pitch: 0.0,
            roll: -90,
            blocking: false,
            matrix: [[0.0, 1.0, 0.0], [-1.0, 0.0, -0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 0.5,
            y: 0.375,
            z: 0.0,
            yaw: 0.0,
            pitch: 0.0,
            roll: 90,
            blocking: false,
            matrix: [[0.0, -1.0, 0.0], [1.0, 0.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
      },
    ],
    passengers: [
      [
        {
          x: 0.0,
          y: 0.125,
          z: 0.0,
        },
      ],
      [
        {
          x: 0.0,
          y: 0.125,
          z: 0.3,
        },
        {
          x: 0.0,
          y: 0.125,
          z: -0.3,
        },
      ],
    ],
    boxes: [],
    trails: [
      {
        x: 0.0,
        y: 0.4,
        z: -1.2,
        size: 0.15,
        rotate: 50.0,
        gray: 0.5,
        length: 15,
      },
    ],
    dyeable: true,
    ws: 2,
    pitchSound: 1.0,
  },
  cargo_airship: {
    cls: "airship",
    size: [1.75, 3.0],
    zoom: 5,
    explode: true,
    sound: "propeller_small",
    start: "engine_start",
    reaction: 50,
    gui: "engine",
    adapt: true,
    interp: 10,
    fuelType: "fuel",
    underwater: false,
    dismountRot: 90,
    props: {
      engineSpeed: 0.0175,
      verticalSpeed: 0.02,
      yawSpeed: 5.0,
      pitchSpeed: 0.0,
      pushSpeed: 0.0,
      brakeFactor: 0.95,
      acceleration: 1.0,
      durability: 1.0,
      fireResistance: 0.0,
      fuel: 1.25,
      friction: 0.015,
      glideFactor: 0.0,
      lift: 0.1,
      rollFactor: 5.0,
      groundPitch: 0.0,
      stabilizer: 0.1,
      wind: 0.05,
      mass: 8.0,
      hud: -1.0,
      dials: -1.0,
      groundFriction: 0.95,
      waterFriction: 0.9,
      lavaFriction: 0.7,
      rotationDecay: 0.97,
      horizontalDecay: 0.97,
      verticalDecay: 0.97,
    },
    slots: {
      upgrade: [0, 1, 2, 3],
      banner: [4],
      dye: [5],
      boiler: [6],
      inventory: [
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        35,
        36,
        37,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        46,
        47,
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        60,
        61,
        62,
        63,
        64,
        65,
        66,
        67,
        68,
        69,
        70,
        71,
        72,
        73,
        74,
        75,
        76,
        77,
        78,
        79,
        80,
        81,
        82,
        83,
        84,
        85,
        86,
      ],
    },
    invSize: 87,
    visibleSize: 87,
    holdSize: 0,
    mounts: [],
    passengers: [
      [
        {
          x: 0.0,
          y: 0.1875,
          z: 0.0,
        },
      ],
      [
        {
          x: 0.0,
          y: 0.1875,
          z: 0.3,
        },
        {
          x: 0.0,
          y: 0.1875,
          z: -0.3,
        },
      ],
    ],
    boxes: [],
    trails: [
      {
        x: 0.0,
        y: 0.45,
        z: -1.2,
        size: 0.15,
        rotate: 50.0,
        gray: 0.5,
        length: 15,
      },
      {
        x: 1.15625,
        y: 2.65,
        z: -1.2,
        size: 0.125,
        rotate: 65.0,
        gray: 0.5,
        length: 10,
      },
      {
        x: -1.15625,
        y: 2.65,
        z: -1.2,
        size: 0.125,
        rotate: 65.0,
        gray: 0.5,
        length: 10,
      },
    ],
    dyeable: true,
    ws: 2,
    pitchSound: 1.0,
  },
  warship: {
    cls: "warship",
    size: [5.0, 6.5],
    zoom: 5,
    explode: true,
    sound: "warship",
    start: "engine_start_warship",
    reaction: 100,
    gui: "engine",
    adapt: true,
    interp: 10,
    fuelType: "fuel",
    underwater: false,
    dismountRot: 90,
    props: {
      engineSpeed: 0.035,
      verticalSpeed: 0.025,
      yawSpeed: 2.5,
      pitchSpeed: 0.0,
      pushSpeed: 0.0,
      brakeFactor: 0.95,
      acceleration: 1.0,
      durability: 3.0,
      fireResistance: 0.0,
      fuel: 0.8,
      friction: 0.015,
      glideFactor: 0.0,
      lift: 0.1,
      rollFactor: 3.0,
      groundPitch: 0.0,
      stabilizer: 0.1,
      wind: 0.01,
      mass: 10.0,
      hud: -1.0,
      dials: -1.0,
      groundFriction: 0.5,
      waterFriction: 0.9,
      lavaFriction: 0.7,
      rotationDecay: 0.97,
      horizontalDecay: 0.97,
      verticalDecay: 0.925,
    },
    slots: {
      upgrade: [0, 1, 2, 5, 6, 7],
      weapon: [3, 8],
      dye: [4],
      booster: [9],
      boiler: [10, 11, 12],
      inventory: [
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        35,
        36,
        37,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        46,
        47,
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        60,
        61,
        62,
        63,
        64,
        65,
        66,
        67,
        68,
        69,
        70,
        71,
        72,
        73,
        74,
        75,
        76,
        77,
        78,
      ],
    },
    invSize: 79,
    visibleSize: 79,
    holdSize: 0,
    mounts: [
      {
        ROTATING: [
          {
            x: -3.875,
            y: 4.625,
            z: 1.825,
            yaw: 90,
            pitch: -90,
            roll: 0.0,
            blocking: false,
            matrix: [[0.0, -1.0, 0.0], [0.0, 0.0, 1.0], [-1.0, -0.0, 0.0]],
          },
          {
            x: 3.875,
            y: 4.625,
            z: 1.825,
            yaw: -90,
            pitch: -90,
            roll: 0.0,
            blocking: false,
            matrix: [[0.0, 1.0, -0.0], [0.0, 0.0, 1.0], [1.0, -0.0, 0.0]],
          },
          {
            x: -3.875,
            y: 4.625,
            z: -1.825,
            yaw: 90,
            pitch: -90,
            roll: 0.0,
            blocking: false,
            matrix: [[0.0, -1.0, 0.0], [0.0, 0.0, 1.0], [-1.0, -0.0, 0.0]],
          },
          {
            x: 3.875,
            y: 4.625,
            z: -1.825,
            yaw: -90,
            pitch: -90,
            roll: 0.0,
            blocking: false,
            matrix: [[0.0, 1.0, -0.0], [0.0, 0.0, 1.0], [1.0, -0.0, 0.0]],
          },
        ],
        FRONT: [
          {
            x: -3.875,
            y: 4.625,
            z: 1.825,
            yaw: 0.0,
            pitch: 0,
            roll: 90,
            blocking: false,
            matrix: [[0.0, -1.0, 0.0], [1.0, 0.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 3.875,
            y: 4.625,
            z: 1.825,
            yaw: 0.0,
            pitch: 0,
            roll: -90,
            blocking: false,
            matrix: [[0.0, 1.0, 0.0], [-1.0, 0.0, -0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: -3.875,
            y: 4.625,
            z: -1.825,
            yaw: 0.0,
            pitch: 0,
            roll: 90,
            blocking: false,
            matrix: [[0.0, -1.0, 0.0], [1.0, 0.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 3.875,
            y: 4.625,
            z: -1.825,
            yaw: 0.0,
            pitch: 0,
            roll: -90,
            blocking: false,
            matrix: [[0.0, 1.0, 0.0], [-1.0, 0.0, -0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        DROP: [
          {
            x: -3.875,
            y: 4.625,
            z: 1.825,
            yaw: 90,
            pitch: 90,
            roll: 0.0,
            blocking: false,
            matrix: [[0.0, 1.0, 0.0], [0.0, 0.0, -1.0], [-1.0, 0.0, 0.0]],
          },
          {
            x: 3.875,
            y: 4.625,
            z: 1.825,
            yaw: -90,
            pitch: 90,
            roll: 0.0,
            blocking: false,
            matrix: [[0.0, -1.0, -0.0], [0.0, 0.0, -1.0], [1.0, 0.0, 0.0]],
          },
          {
            x: -3.875,
            y: 4.625,
            z: -1.825,
            yaw: 90,
            pitch: 90,
            roll: 0.0,
            blocking: false,
            matrix: [[0.0, 1.0, 0.0], [0.0, 0.0, -1.0], [-1.0, 0.0, 0.0]],
          },
          {
            x: 3.875,
            y: 4.625,
            z: -1.825,
            yaw: -90,
            pitch: 90,
            roll: 0.0,
            blocking: false,
            matrix: [[0.0, -1.0, -0.0], [0.0, 0.0, -1.0], [1.0, 0.0, 0.0]],
          },
        ],
      },
      {
        ROTATING: [
          {
            x: -2.375,
            y: 4.625,
            z: 4.625,
            yaw: 0,
            pitch: 90,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 0.0, -1.0], [-0.0, 1.0, 0.0]],
          },
          {
            x: 2.375,
            y: 4.625,
            z: 4.625,
            yaw: 0,
            pitch: 90,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 0.0, -1.0], [-0.0, 1.0, 0.0]],
          },
        ],
        FRONT: [
          {
            x: -2.375,
            y: 4.875,
            z: 4.375,
            yaw: 0,
            pitch: 0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 2.375,
            y: 4.875,
            z: 4.375,
            yaw: 0,
            pitch: 0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        DROP: [
          {
            x: -2.375,
            y: 4.25,
            z: 4.25,
            yaw: 0,
            pitch: 0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 2.375,
            y: 4.25,
            z: 4.25,
            yaw: 0,
            pitch: 0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
      },
    ],
    passengers: [
      [
        {
          x: 0.0,
          y: 0.8125,
          z: 0.6,
        },
      ],
      [
        {
          x: 0.0,
          y: 0.8125,
          z: 0.6,
        },
        {
          x: 0.0,
          y: 0.0,
          z: 0.0,
        },
      ],
      [
        {
          x: 0.0,
          y: 0.8125,
          z: 0.6,
        },
        {
          x: 0.0,
          y: 0.0,
          z: 0.0,
        },
        {
          x: 0.0,
          y: 0.8125,
          z: -0.3,
        },
      ],
      [
        {
          x: 0.0,
          y: 0.8125,
          z: 0.6,
        },
        {
          x: 0.0,
          y: 0.0,
          z: 0.0,
        },
        {
          x: 0.3,
          y: 0.8125,
          z: -0.25,
        },
        {
          x: -0.3,
          y: 0.8125,
          z: -0.35,
        },
      ],
    ],
    boxes: [],
    trails: [
      {
        x: 0.0,
        y: 1.4,
        z: -2.5,
        size: 0.25,
        rotate: 40.0,
        gray: 0.25,
        length: 15,
      },
      {
        x: 2.5,
        y: 4.6,
        z: -5.5,
        size: 0.25,
        rotate: 40.0,
        gray: 0.25,
        length: 14,
      },
      {
        x: 0.0,
        y: 4.6,
        z: -5.5,
        size: 0.25,
        rotate: 40.0,
        gray: 0.25,
        length: 16,
      },
      {
        x: -2.5,
        y: 4.6,
        z: -5.5,
        size: 0.25,
        rotate: 40.0,
        gray: 0.25,
        length: 14,
      },
    ],
    dyeable: true,
    ws: 2,
    pitchSound: 1.0,
  },
  quadrocopter: {
    cls: "quadrocopter",
    size: [1.5, 0.5],
    zoom: 0,
    explode: true,
    sound: "propeller_tiny",
    start: "engine_start",
    reaction: 20,
    gui: "engine",
    adapt: false,
    interp: 5,
    fuelType: "fuel",
    underwater: false,
    dismountRot: 90,
    props: {
      engineSpeed: 0.0325,
      verticalSpeed: 0.0325,
      yawSpeed: 0.15,
      pitchSpeed: 1.5,
      pushSpeed: 0.0,
      brakeFactor: 0.95,
      acceleration: 1.0,
      durability: 1.0,
      fireResistance: 0.0,
      fuel: 0.5,
      friction: 0.015,
      glideFactor: 0.0,
      lift: 0.1,
      rollFactor: 15.0,
      groundPitch: 0.0,
      stabilizer: 0.1,
      wind: 0.0125,
      mass: 1.0,
      hud: -1.0,
      dials: -1.0,
      groundFriction: 0.25,
      waterFriction: 0.9,
      lavaFriction: 0.7,
      rotationDecay: 0.97,
      horizontalDecay: 0.9,
      verticalDecay: 0.8,
    },
    slots: {
      boiler: [0],
      weapon: [1],
      upgrade: [2],
      inventory: [3, 4, 5, 6, 7, 8],
    },
    invSize: 9,
    visibleSize: 9,
    holdSize: 0,
    mounts: [
      {
        ROTATING: [
          {
            x: 0,
            y: 0.875,
            z: -0.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: true,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        FRONT: [
          {
            x: 0,
            y: 0.375,
            z: 1.0,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        DROP: [
          {
            x: 0,
            y: 0.375,
            z: 0,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
      },
    ],
    passengers: [
      [
        {
          x: 0.0,
          y: 0.5,
          z: -0.1,
        },
      ],
    ],
    boxes: [],
    trails: [],
    dyeable: false,
    ws: 2,
    pitchSound: 1.0,
  },
  bamboo_hopper: {
    cls: "airplane",
    size: [3.0, 1.5],
    zoom: 6,
    explode: true,
    sound: "propeller_bamboo_hopper",
    start: "engine_start_bamboo_hopper",
    reaction: 20,
    gui: "engine",
    adapt: true,
    interp: 10,
    fuelType: "fuel",
    underwater: true,
    dismountRot: 0,
    props: {
      engineSpeed: 0.025,
      verticalSpeed: 0.0,
      yawSpeed: 3.5,
      pitchSpeed: 3.5,
      pushSpeed: 0.02,
      brakeFactor: 0.96,
      acceleration: 0.8,
      durability: 1.0,
      fireResistance: 0.0,
      fuel: 1.5,
      friction: 0.001,
      glideFactor: 0.075,
      lift: 0.18,
      rollFactor: 30.0,
      groundPitch: 1.0,
      stabilizer: 0.0,
      wind: 0.04,
      mass: 2.0,
      hud: -1.0,
      dials: -1.0,
      groundFriction: 0.85,
      waterFriction: 0.9,
      lavaFriction: 0.7,
      rotationDecay: 0.97,
      horizontalDecay: 0.99,
      verticalDecay: 0.985,
    },
    slots: {
      boiler: [0],
      booster: [1],
      weapon: [2, 3],
      upgrade: [4, 5, 6, 7],
      inventory: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
    },
    invSize: 24,
    visibleSize: 24,
    holdSize: 0,
    mounts: [
      {
        ROTATING: [
          {
            x: 3.4375,
            y: 2.0625,
            z: 0.75,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: -3.4375,
            y: 2.0625,
            z: 0.75,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        FRONT: [
          {
            x: -2.0,
            y: 1.5,
            z: 1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 180.0,
            blocking: false,
            matrix: [[-1.0, -0.0, 0.0], [0.0, -1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 2.0,
            y: 1.5,
            z: 1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 180.0,
            blocking: false,
            matrix: [[-1.0, -0.0, 0.0], [0.0, -1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        DROP: [
          {
            x: -2.0,
            y: 1.5,
            z: 1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 2.0,
            y: 1.5,
            z: 1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
      },
      {
        ROTATING: [
          {
            x: 3.4375,
            y: 1.9375,
            z: -1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: -3.4375,
            y: 1.9375,
            z: -1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        FRONT: [
          {
            x: -5.0,
            y: 1.5,
            z: 1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 180.0,
            blocking: false,
            matrix: [[-1.0, -0.0, 0.0], [0.0, -1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 5.0,
            y: 1.5,
            z: 1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 180.0,
            blocking: false,
            matrix: [[-1.0, -0.0, 0.0], [0.0, -1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
        DROP: [
          {
            x: -5.0,
            y: 1.5,
            z: 1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
          {
            x: 5.0,
            y: 1.5,
            z: 1.5,
            yaw: 0.0,
            pitch: 0.0,
            roll: 0.0,
            blocking: false,
            matrix: [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [-0.0, 0.0, 1.0]],
          },
        ],
      },
    ],
    passengers: [
      [
        {
          x: 0.0,
          y: 0.625,
          z: 0.9375,
        },
      ],
      [
        {
          x: 0.0,
          y: 0.625,
          z: 0.9375,
        },
        {
          x: 0.4375,
          y: 0.625,
          z: -0.25,
        },
      ],
      [
        {
          x: 0.0,
          y: 0.625,
          z: 0.9375,
        },
        {
          x: 0.4375,
          y: 0.625,
          z: -0.25,
        },
        {
          x: -0.4375,
          y: 0.625,
          z: -0.25,
        },
      ],
    ],
    boxes: [
      {
        width: 1.1,
        height: 1.0,
        x: 0.0,
        y: 0.0,
        z: 2.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: 1.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: 2.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: 3.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: 4.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: 5.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: 6.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: -1.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: -2.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: -3.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: -4.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: -5.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 1.1,
        height: 0.375,
        x: -6.0,
        y: 1.65,
        z: 1.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: -3.5,
        y: 1.65,
        z: 0.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: -3.5,
        y: 1.65,
        z: -1.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: -3.5,
        y: 1.65,
        z: -2.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: -3.5,
        y: 1.65,
        z: -3.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: -3.5,
        y: 1.65,
        z: -4.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: -3.5,
        y: 1.65,
        z: -5.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: -3.5,
        y: 1.65,
        z: -6.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: 3.5,
        y: 1.65,
        z: 0.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: 3.5,
        y: 1.65,
        z: -1.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: 3.5,
        y: 1.65,
        z: -2.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: 3.5,
        y: 1.65,
        z: -3.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: 3.5,
        y: 1.65,
        z: -4.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: 3.5,
        y: 1.65,
        z: -5.0,
      },
      {
        width: 0.8,
        height: 0.8,
        x: 3.5,
        y: 1.65,
        z: -6.0,
      },
    ],
    trails: [
      {
        x: 0.0,
        y: 0.75,
        z: -2.25,
        size: 0.5,
        gray: 1.0,
        length: 20,
        rotate: 48.0,
      },
    ],
    dyeable: false,
    ws: 2,
    pitchSound: 1.0,
  },
};
var UPG = {
  "ia:armor_piercing_rounds": {
    weaponDamage: 0.3,
    armorPiercing: 1.0,
  },
  "ia:armor_plating": {
    durability: 0.5,
    engineSpeed: -0.15,
    fuel: 0.25,
  },
  "ia:bomb_bay_module": {
    bombBay: 1.0,
  },
  "ia:eco_engine": {
    engineSpeed: -0.2,
    fuel: -0.75,
  },
  "ia:enhanced_propeller": {
    engineSpeed: 0.05,
    friction: -0.75,
  },
  "ia:extended_range_barrels": {
    weaponRange: 0.5,
  },
  "ia:external_cargo_hooks": {
    cargoHooks: 1.0,
  },
  "ia:gunner_control_stations": {
    gunnerStations: 1.0,
  },
  "ia:gyroscope": {
    wind: -1.0,
    stabilizer: 0.03,
  },
  "ia:gyroscope_dials": {
    wind: -1.0,
    stabilizer: 0.03,
    dials: -1.0,
  },
  "ia:gyroscope_hud": {
    wind: -1.0,
    stabilizer: 0.03,
    hud: -1.0,
  },
  "ia:high_capacity_magazines": {
    weaponAmmo: 0.5,
  },
  "ia:high_explosive_rounds": {
    weaponDamage: -0.15,
    explosiveRounds: 1.0,
  },
  "ia:hull_reinforcement": {
    durability: 1.0,
  },
  "ia:improved_landing_gear": {
    acceleration: 0.75,
  },
  "ia:incendiary_rounds": {
    incendiary: 1.0,
  },
  "ia:industrial_gears": {
    fuel: -0.2,
  },
  "ia:nether_engine": {
    engineSpeed: 0.3,
    fuel: 0.3,
  },
  "ia:parachute_system": {
    parachutes: 1.0,
  },
  "ia:precision_sights": {
    weaponSpread: -0.7,
  },
  "ia:rapid_reload": {
    weaponRate: 0.3,
  },
  "ia:reinforced_airframe": {
    durability: 0.25,
    wind: -0.3,
    acceleration: -0.1,
    yawSpeed: -0.1,
    pitchSpeed: -0.1,
  },
  "ia:searchlight": {
    searchlight: 1.0,
  },
  "ia:stereo": {
    stereo: 1.0,
  },
  "ia:smoke_canister": {
    smokes: 1.0,
  },
  "ia:crop_duster": {
    duster: 1.0,
  },
  "ia:camp_roll": {
    camp: 1.0,
  },
  "ia:emergency_canopy": {
    canopy: 1.0,
  },
  "ia:tow_hook": {
    towHook: 1.0,
  },
  "ia:cabin_heater": {
    heater: 1.0,
  },
  "ia:rope_ladder": {
    ladder: 1.0,
  },
  "ia:firework_rack": {
    fireworks: 1.0,
  },
  "ia:steel_boiler": {
    engineSpeed: 0.2,
    fuel: 0.5,
  },
  "ia:sturdy_pipes": {
    engineSpeed: 0.08,
  },
  "ia:supercharger": {
    engineSpeed: 0.3,
    acceleration: 0.3,
    fuel: 0.5,
  },
};
var SPOS = {
  engineSpeed: true,
  verticalSpeed: true,
  yawSpeed: true,
  pitchSpeed: true,
  pushSpeed: true,
  brakeFactor: true,
  acceleration: true,
  durability: true,
  fireResistance: true,
  fuel: false,
  friction: false,
  glideFactor: true,
  lift: true,
  rollFactor: true,
  groundPitch: true,
  stabilizer: true,
  wind: false,
  mass: false,
  hud: false,
  dials: false,
  groundFriction: false,
  waterFriction: false,
  lavaFriction: false,
  rotationDecay: false,
  horizontalDecay: false,
  verticalDecay: false,
  weaponDamage: true,
  armorPiercing: true,
  explosiveRounds: true,
  weaponRange: true,
  weaponRate: true,
  weaponSpread: false,
  incendiary: true,
  weaponAmmo: true,
  bombBay: true,
  gunnerStations: true,
  cargoHooks: true,
  parachutes: true,
  searchlight: true,
  stereo: true,
  smokes: true,
  duster: true,
  camp: true,
  canopy: true,
  towHook: true,
  heater: true,
  ladder: true,
  fireworks: true,
};
var WPI = {
  "ia:rotary_cannon": {
    mount: "ROTATING",
    id: 1,
    t: "rc",
  },
  "ia:telescope": {
    mount: "ROTATING",
    id: 3,
    t: "ts",
  },
  "ia:heavy_crossbow": {
    mount: "FRONT",
    id: 2,
    t: "hc",
  },
  "ia:bomb_bay": {
    mount: "DROP",
    id: 4,
    t: "bb",
  },
  "ia:autopilot": {
    mount: "NONE",
    id: 5,
    t: "ap",
  },
  "ia:light_machine_gun": {
    mount: "ROTATING",
    id: 6,
    t: "mgl",
    kind: "gun",
    rate: 12,
    dmg: 2.5,
    spd: 4.5,
    inc: 1.6,
    ammo: {
      "minecraft:gunpowder": 24,
    },
  },
  "ia:medium_machine_gun": {
    mount: "ROTATING",
    id: 7,
    t: "mgm",
    kind: "gun",
    rate: 9,
    dmg: 4,
    spd: 4.5,
    inc: 1.3,
    ammo: {
      "minecraft:gunpowder": 18,
    },
  },
  "ia:heavy_machine_gun": {
    mount: "ROTATING",
    id: 8,
    t: "mgh",
    kind: "gun",
    rate: 6,
    dmg: 6.5,
    spd: 4.8,
    inc: 1.0,
    ammo: {
      "minecraft:gunpowder": 12,
    },
  },
  "ia:light_autocannon": {
    mount: "ROTATING",
    id: 9,
    t: "acl",
    kind: "gun",
    rate: 4,
    dmg: 9,
    spd: 4.2,
    inc: 0.9,
    big: true,
    ammo: {
      "minecraft:iron_nugget": 3,
    },
  },
  "ia:medium_autocannon": {
    mount: "ROTATING",
    id: 10,
    t: "acm",
    kind: "gun",
    rate: 3,
    dmg: 13,
    spd: 4.2,
    inc: 0.8,
    big: true,
    ammo: {
      "minecraft:iron_nugget": 2,
    },
  },
  "ia:heavy_autocannon": {
    mount: "ROTATING",
    id: 11,
    t: "ach",
    kind: "gun",
    rate: 2,
    dmg: 18,
    spd: 4.4,
    inc: 0.7,
    big: true,
    ammo: {
      "minecraft:iron_nugget": 1,
    },
  },
  "ia:light_cannon": {
    mount: "FRONT",
    id: 12,
    t: "cnl",
    kind: "shell",
    rate: 1.0,
    dmg: 14,
    spd: 3.4,
    inc: 0.4,
    grav: 0.012,
    exp: 1.2,
    brk: true,
    ammo: {
      "minecraft:iron_ingot": 3,
    },
  },
  "ia:medium_cannon": {
    mount: "FRONT",
    id: 13,
    t: "cnm",
    kind: "shell",
    rate: 0.7,
    dmg: 22,
    spd: 3.4,
    inc: 0.3,
    grav: 0.012,
    exp: 2.2,
    brk: true,
    ammo: {
      "minecraft:iron_ingot": 2,
    },
  },
  "ia:heavy_cannon": {
    mount: "FRONT",
    id: 14,
    t: "cnh",
    kind: "shell",
    rate: 0.4,
    dmg: 34,
    spd: 3.6,
    inc: 0.2,
    grav: 0.012,
    exp: 3.5,
    brk: true,
    ammo: {
      "minecraft:iron_ingot": 1,
    },
  },
  "ia:light_rocket_pod": {
    mount: "FRONT",
    id: 15,
    t: "rpl",
    kind: "rocket",
    rate: 3,
    dmg: 6,
    spd: 1.6,
    inc: 1.2,
    exp: 1.2,
    brk: false,
    ammo: {
      "minecraft:firework_rocket": 4,
    },
  },
  "ia:medium_rocket_pod": {
    mount: "FRONT",
    id: 16,
    t: "rpm",
    kind: "rocket",
    rate: 2,
    dmg: 9,
    spd: 1.6,
    inc: 1.0,
    exp: 1.8,
    brk: false,
    ammo: {
      "minecraft:firework_rocket": 3,
    },
  },
  "ia:heavy_rocket_pod": {
    mount: "FRONT",
    id: 17,
    t: "rph",
    kind: "rocket",
    rate: 1.2,
    dmg: 14,
    spd: 1.6,
    inc: 0.8,
    exp: 3.0,
    brk: true,
    ammo: {
      "minecraft:firework_rocket": 1,
    },
  },
  "ia:heavy_bomb": {
    mount: "DROP",
    id: 18,
    t: "bmh",
    kind: "bomb",
    rate: 0.5,
    dmg: 30,
    exp: 4.5,
    brk: true,
    ammo: {
      "minecraft:tnt": 1,
    },
  },
  "ia:cluster_bomb": {
    mount: "DROP",
    id: 19,
    t: "bmc",
    kind: "cluster",
    rate: 0.5,
    dmg: 8,
    exp: 1.6,
    brk: false,
    n: 7,
    ammo: {
      "minecraft:tnt": 1,
    },
  },
  "ia:guided_bomb": {
    mount: "DROP",
    id: 20,
    t: "bmg",
    kind: "guided",
    rate: 0.4,
    dmg: 26,
    exp: 3.5,
    brk: true,
    ammo: {
      "minecraft:tnt": 1,
    },
  },
  "ia:torpedo": {
    mount: "DROP",
    id: 21,
    t: "tpd",
    kind: "torpedo",
    rate: 0.3,
    dmg: 36,
    spd: 1.1,
    exp: 3.0,
    brk: false,
    ammo: {
      "minecraft:tnt": 1,
    },
  },
  "ia:depth_charge": {
    mount: "DROP",
    id: 22,
    t: "dch",
    kind: "depth",
    rate: 0.5,
    dmg: 30,
    exp: 4.0,
    brk: false,
    ammo: {
      "minecraft:tnt": 1,
    },
  },
  "ia:heat_seeking_missile": {
    mount: "FRONT",
    id: 23,
    t: "msh",
    kind: "heat",
    rate: 0.5,
    dmg: 20,
    spd: 2.6,
    exp: 2.5,
    brk: false,
    ammo: {
      "minecraft:firework_rocket": 1,
    },
  },
  "ia:radar_guided_missile": {
    mount: "FRONT",
    id: 24,
    t: "msr",
    kind: "radar",
    rate: 0.4,
    dmg: 24,
    spd: 2.8,
    exp: 2.5,
    brk: false,
    ammo: {
      "minecraft:firework_rocket": 1,
    },
  },
  "ia:flare_dispenser": {
    mount: "DROP",
    id: 25,
    t: "flr",
    kind: "flare",
    rate: 2,
    ammo: {
      "minecraft:fire_charge": 4,
    },
  },
  "ia:smoke_dispenser": {
    mount: "DROP",
    id: 26,
    t: "smk",
    kind: "smoke",
    rate: 1,
    ammo: {
      "minecraft:coal": 4,
    },
  },
};
var CFD = {
  speedMultiplier: 1.6,
  liftAssist: 1.8,
  lookSteering: true,
  flightCameraEffects: true,
  flightFov: 70,
  enableDropsForNonPlayer: true,
  enableCrashExplosion: true,
  enableCrashBlockDestruction: false,
  enableCrashFire: false,
  crashExplosionRadius: 2.0,
  crashDamage: 2.0,
  preventKillThroughCrash: true,
  damagePerHealthPoint: 30,
  useThirdPersonByDefault: false,
  enableTrails: true,
  fuelConsumption: 1.0,
  windClearWeather: 1.0,
  windRainWeather: 3.0,
  windThunderWeather: 3.0,
  repairSpeed: 0.025,
  repairExhaustion: 0.5,
  collisionDamage: true,
  collisionDamageMultiplier: 40.0,
  burnFuelInCreative: false,
  acceptVanillaFuel: true,
  showHotbarEngineGauge: true,
  weaponsAreDestructive: false,
  dropAircraft: true,
  dropInventory: true,
  dropUpgrades: false,
  regenerateHealthEveryNTicks: 0,
  requireShiftForRepair: false,
  defaultCanEnter: true,
  rotaryCannonDamage: 5.0,
  heavyCrossBowVelocity: 3.0,
  airshipCruise: true,
  wearPerMinute: 0.0,
  repairMaterials: false,
  heavyWeaponsBreakBlocks: true,
  autoFire: true,
  allowPvp: true,
  nosedives: true,
  breakupChance: 40,
  wildfireRadius: 32,
  highAltitude: true,
  fuelList: {
    "minecraft:blaze_powder": 1200,
  },
  validDimensions: {
    "minecraft:overworld": true,
    "minecraft:nether": true,
    "minecraft:the_end": true,
  },
  gunpowderAmmunition: {
    "minecraft:gunpowder": 100,
  },
  arrowAmmunition: {
    "minecraft:arrow": 100,
  },
  bombBayAmmunition: {
    "minecraft:tnt": 100,
  },
  bombBayEntity: {
    "minecraft:egg": "minecraft:chicken",
  },
  canEnter: {
    "minecraft:player": false,
    "#water_animals": false,
  },
};
var M = new Map(),
  L = new Set(),
  T = 0,
  BU = [],
  TN = [],
  OR = [],
  SM = [],
  FL = [],
  AL = [],
  XQ = [],
  DB = [],
  SPL = [],
  LRF = new Map(),
  PP = {},
  cc = null,
  WX = {};
var DC = {
  white: 16383998,
  orange: 16351261,
  magenta: 13061821,
  light_blue: 3847130,
  yellow: 16701501,
  lime: 8439583,
  pink: 15961002,
  gray: 4673362,
  light_gray: 10329495,
  cyan: 1481884,
  purple: 8991416,
  blue: 3949738,
  brown: 8606770,
  green: 6192150,
  red: 11546150,
  black: 1908001,
};
var SEA = {
  "minecraft:overworld": 63,
  "minecraft:nether": 32,
  "minecraft:the_end": 0,
};
var CD = {
  "ia:rotary_cannon": "rc",
  "ia:telescope": "ts",
  "ia:heavy_crossbow": "hc",
  "ia:bomb_bay": "bb",
};
var WAN = [
  "minecraft:cod",
  "minecraft:dolphin",
  "minecraft:glow_squid",
  "minecraft:pufferfish",
  "minecraft:salmon",
  "minecraft:squid",
  "minecraft:tadpole",
  "minecraft:tropicalfish",
];
var FIR = ["fire", "fireTick", "lava", "campfire", "soulCampfire", "magma"];
var FZ = {
  lava_bucket: 20000,
  coal_block: 16000,
  dried_kelp_block: 4001,
  blaze_rod: 2400,
  coal: 1600,
  charcoal: 1600,
  scaffolding: 50,
  bamboo: 50,
  stick: 100,
  bowl: 100,
  deadbush: 100,
  dead_bush: 100,
  azalea: 100,
  flowering_azalea: 100,
  crossbow: 300,
  bow: 300,
  fishing_rod: 300,
  ladder: 300,
  noteblock: 300,
  bookshelf: 300,
  chiseled_bookshelf: 300,
  lectern: 300,
  jukebox: 300,
  chest: 300,
  trapped_chest: 300,
  crafting_table: 300,
  daylight_detector: 300,
  daylight_detector_inverted: 300,
  loom: 300,
  barrel: 300,
  cartography_table: 300,
  fletching_table: 300,
  smithing_table: 300,
  composter: 300,
  mangrove_roots: 300,
  bamboo_mosaic: 300,
  bamboo_block: 300,
  stripped_bamboo_block: 300,
  wooden_shovel: 200,
  wooden_sword: 200,
  wooden_hoe: 200,
  wooden_axe: 200,
  wooden_pickaxe: 200,
  banner: 300,
  wool: 100,
  carpet: 67,
  sapling: 100,
  wooden_door: 200,
  trapdoor: 300,
  fence_gate: 300,
  wooden_pressure_plate: 300,
  wooden_button: 100,
  wooden_slab: 150,
  planks: 300,
  log: 300,
  log2: 300,
  fence: 300,
  boat: 1200,
  chest_boat: 1200,
};
var WD = /(oak|spruce|birch|jungle|acacia|mangrove|cherry|bamboo|pale_oak)/;
var PSB =
  /(air|grass|fern|flower|torch|sapling|mushroom|vine|button|lever|rail|sign|banner|dead_bush|deadbush|seagrass|kelp|sugar_cane|reeds|wheat|carrots|potatoes|beetroot|nether_wart|sweet_berry|redstone_wire|tripwire|pressure_plate|web|light_block|structure_void|snow_layer|bush|poppy|dandelion|tulip|orchid|allium|bluet|daisy|cornflower|lily_of_the_valley|wither_rose|azure|petals|lichen|moss_carpet|roots|sprouts|fungus|coral_fan|hanging_roots|spore|eyeblossom|leaf_litter|cactus_flower)/;
var CB = [
  "enableCrashExplosion",
  "enableCrashBlockDestruction",
  "enableCrashFire",
  "preventKillThroughCrash",
  "enableDropsForNonPlayer",
  "enableTrails",
  "useThirdPersonByDefault",
  "collisionDamage",
  "burnFuelInCreative",
  "acceptVanillaFuel",
  "showHotbarEngineGauge",
  "weaponsAreDestructive",
  "dropAircraft",
  "dropInventory",
  "dropUpgrades",
  "requireShiftForRepair",
  "defaultCanEnter",
  "lookSteering",
  "flightCameraEffects",
  "allowPvp",
  "nosedives",
  "highAltitude",
  "airshipCruise",
  "autoFire",
  "heavyWeaponsBreakBlocks",
  "repairMaterials",
];
var CN = [
  "speedMultiplier",
  "liftAssist",
  "flightFov",
  "crashExplosionRadius",
  "crashDamage",
  "damagePerHealthPoint",
  "fuelConsumption",
  "windClearWeather",
  "windRainWeather",
  "windThunderWeather",
  "repairSpeed",
  "repairExhaustion",
  "collisionDamageMultiplier",
  "regenerateHealthEveryNTicks",
  "rotaryCannonDamage",
  "heavyCrossBowVelocity",
  "wearPerMinute",
  "breakupChance",
  "wildfireRadius",
];
var CJ = [
  "fuelList",
  "validDimensions",
  "gunpowderAmmunition",
  "arrowAmmunition",
  "bombBayAmmunition",
  "bombBayEntity",
  "canEnter",
];
var OPT = [
  "speedMultiplier",
  "liftAssist",
  "useThirdPersonByDefault",
  "enableTrails",
  "fuelConsumption",
  "windClearWeather",
  "windRainWeather",
  "windThunderWeather",
  "repairSpeed",
  "repairExhaustion",
  "collisionDamage",
  "burnFuelInCreative",
  "acceptVanillaFuel",
  "showHotbarEngineGauge",
  "enableCrashExplosion",
  "enableCrashBlockDestruction",
  "enableCrashFire",
  "crashExplosionRadius",
  "crashDamage",
  "preventKillThroughCrash",
  "damagePerHealthPoint",
  "weaponsAreDestructive",
  "dropInventory",
  "dropUpgrades",
  "regenerateHealthEveryNTicks",
  "requireShiftForRepair",
  "defaultCanEnter",
  "airshipCruise",
  "wearPerMinute",
  "repairMaterials",
  "heavyWeaponsBreakBlocks",
  "autoFire",
  "allowPvp",
  "nosedives",
  "highAltitude",
  "collisionDamageMultiplier",
  "rotaryCannonDamage",
  "heavyCrossBowVelocity",
  "dropAircraft",
  "enableDropsForNonPlayer",
  "lookSteering",
  "flightCameraEffects",
  "flightFov",
  "breakupChance",
  "wildfireRadius",
];

function gps() {
  var ps = {},
    o = {};
  try {
    ps = w.getPackSettings() || {};
  } catch (e) {
    ps = {};
  }
  for (var k in ps)
    if (
      k.indexOf("ia:") == 0 &&
      CFD[k.slice(3)] !== undefined &&
      typeof ps[k] == typeof CFD[k.slice(3)]
    )
      o[k.slice(3)] = ps[k];
  return Object.assign({}, CFD, o);
}
function gov() {
  var x = w.getDynamicProperty("ia:cfg");
  if (typeof x == "string") {
    try {
      return JSON.parse(x);
    } catch (e) { }
  }
  return {};
}
function gc() {
  if (cc) return cc;
  cc = Object.assign(gps(), gov());
  return cc;
}
function v3(x, y, z) {
  return { x: x, y: y, z: z };
}
function ln(a) {
  return Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
}
function nm(a) {
  var l = ln(a);
  return l > 1e-9 ? v3(a.x / l, a.y / l, a.z / l) : v3(0, 0, 0);
}
function dt(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}
function ad(a, b) {
  return v3(a.x + b.x, a.y + b.y, a.z + b.z);
}
function sc(a, k) {
  return v3(a.x * k, a.y * k, a.z * k);
}
function wr(a) {
  a = a % 360;
  if (a >= 180) a -= 360;
  if (a < -180) a += 360;
  return a;
}
function cl(v, a, b) {
  return v < a ? a : v > b ? b : v;
}
function rd(d) {
  return (d * Math.PI) / 180;
}
function mY(t) {
  var c = Math.cos(t),
    s = Math.sin(t);
  return [
    [c, 0, s],
    [0, 1, 0],
    [-s, 0, c],
  ];
}
function mX(t) {
  var c = Math.cos(t),
    s = Math.sin(t);
  return [
    [1, 0, 0],
    [0, c, -s],
    [0, s, c],
  ];
}
function mZ(t) {
  var c = Math.cos(t),
    s = Math.sin(t);
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1],
  ];
}
function mm(a, b) {
  var r = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  for (var i = 0; i < 3; i++)
    for (var j = 0; j < 3; j++)
      for (var k = 0; k < 3; k++) r[i][j] += a[i][k] * b[k][j];
  return r;
}
function mv(m, v) {
  return v3(
    m[0][0] * v.x + m[0][1] * v.y + m[0][2] * v.z,
    m[1][0] * v.x + m[1][1] * v.y + m[1][2] * v.z,
    m[2][0] * v.x + m[2][1] * v.y + m[2][2] * v.z,
  );
}
function tp(m) {
  return [
    [m[0][0], m[1][0], m[2][0]],
    [m[0][1], m[1][1], m[2][1]],
    [m[0][2], m[1][2], m[2][2]],
  ];
}
function cnz(t) {
  var r = 0;
  for (var i = 0; i < 5; i++) {
    r += Math.cos(t);
    t *= 1.3;
  }
  return r;
}
function mkI(n) {
  return { v: 0, l: 0, s: 0, ls: 0, st: 1 / n };
}
function uI(o, n) {
  o.l = o.v;
  o.v = n;
  o.ls = o.s;
  dI(o, n, o.st);
}
function dI(o, t, d) {
  o.s = o.s * (1 - d) + t * d;
}
function dp(e, k, d) {
  var v = e.getDynamicProperty(k);
  return v === undefined ? d : v;
}
function inv(e) {
  var c = e.getComponent("minecraft:inventory");
  return c ? c.container : undefined;
}
function gbl(dm, p) {
  var r = dm.heightRange;
  if (p.y < r.min || p.y >= r.max) return undefined;
  try {
    return dm.getBlock(p);
  } catch (x) {
    return undefined;
  }
}
function spt(dm, id, p, m) {
  try {
    dm.spawnParticle(id, p, m);
  } catch (x) { }
}
function cex(dm, l, r, o) {
  try {
    dm.createExplosion(l, r, o);
  } catch (x) { }
}
function rdo(p) {
  try {
    var c = p.getComponent("minecraft:riding");
    return c ? c.entityRidingOn : undefined;
  } catch (x) {
    return undefined;
  }
}
function rdr(e) {
  var r = e.getComponent("minecraft:rideable");
  return r ? r.getRiders() : [];
}
function isP(x) {
  return !!x && x.typeId == "minecraft:player";
}
function isA(e) {
  return !!e && e.typeId.startsWith("ia:") && !!AC[e.typeId.slice(3)];
}
function aik(id) {
  if (!id || id.slice(0, 3) != "ia:") return;
  var k = id.slice(3);
  if (k.slice(-5) == "_item") k = k.slice(0, -5);
  return AC[k] ? k : void 0;
}
function aii(k) {
  return "ia:" + k + "_item";
}
function lgi(c, i, x) {
  var k = x.typeId.slice(3);
  if (!AC[k]) return x;
  var y = new IS(aii(k), x.amount);
  if (x.nameTag) y.nameTag = x.nameTag;
  try {
    for (var d of x.getDynamicPropertyIds()) y.setDynamicProperty(d, x.getDynamicProperty(d));
  } catch (z) { }
  var a = x.getComponent("minecraft:dyeable"),
    b = y.getComponent("minecraft:dyeable");
  if (a && b && a.color) b.color = a.color;
  c.setItem(i, y);
  return c.getItem(i) || y;
}
function pcr(e) {
  var p = rdr(e)[0];
  return isP(p) && p.getGameMode() == GameMode.Creative;
}
function pst(p) {
  var q = PP[p.id];
  if (!q) {
    q = {
      cb: false,
      fu: 0,
      at: 0,
      rid: null,
      cam: false,
      sc: false,
      mu: 0,
      mf: p.getDynamicProperty("ia:mf"),
      lp: -1,
    };
    PP[p.id] = q;
  }
  return q;
}
function lst(q) {
  return q.mf === undefined ? gc().lookSteering !== false : !!q.mf;
}
function pfx(p) {
  var v = p.getDynamicProperty("ia:fx");
  return v === undefined ? gc().flightCameraEffects !== false : !!v;
}
function say(p, m) {
  p.onScreenDisplay.setActionBar(m);
  pst(p).mu = T + 40;
}
function sco(o, p, n) {
  var b = w.scoreboard.getObjective(o);
  if (b && n) b.addScore(p, n);
}
function sob() {
  var x2 = [
    ["ia_distance", "Distance Flown in Aircraft"],
    ["ia_time", "Time in Aircraft"],
    ["ia_fuel", "Fuel Burned in Aircraft"],
    ["ia_damage", "Damage Caused to Aircraft"],
    ["ia_crashes", "Crashed Aircraft"],
    ["ia_kills", "Aircraft Shot Down"],
  ];
  for (var x of x2)
    if (!w.scoreboard.getObjective(x[0])) w.scoreboard.addObjective(x[0], x[1]);
}

function gs(e) {
  var s = M.get(e.id);
  if (s) return s;
  var k = e.typeId.slice(3),
    d = AC[k],
    fx = e.getDynamicProperty("ia:fu"),
    nb = (d.slots.boiler || []).length,
    ff = [];
  for (var i = 0; i < nb; i++) ff.push(0);
  if (typeof fx == "string") {
    var q = fx.split(",");
    for (var j = 0; j < nb && j < q.length; j++) ff[j] = parseInt(q[j]) || 0;
  }
  s = {
    k: k,
    d: d,
    vx: 0,
    vy: 0,
    vz: 0,
    yaw: e.getRotation().y,
    pit: dp(e, "ia:p", 0),
    rol: 0,
    prol: 0,
    hp: dp(e, "ia:hp", 1),
    tg: dp(e, "ia:tg", 0),
    ep: mkI(20),
    er: 0,
    su: 0,
    es: 0,
    fu: ff,
    px: mkI(d.interp),
    py: mkI(d.interp),
    pz: mkI(d.interp),
    mx: 0,
    my: 0,
    mz: 0,
    lx: 0,
    ly: 0,
    lz: 0,
    l2x: 0,
    l2y: 0,
    l2z: 0,
    aly: 0,
    iwl: 0,
    bo: 0,
    ht: 0,
    hd: 1,
    dw: 0,
    fc: 0,
    wp: {},
    cu: { PULL_UP: 0, VOID: 0, DAMAGED: 0 },
    mw: 0,
    lfs: "N",
    tc: 0,
    lte: -100,
    dye: dp(e, "ia:dye", -1),
    bank: dp(e, "ia:bank", 0),
    u: {},
    pc: {},
    pl: null,
    lm: null,
    lg: 0.04,
    fh: 0,
    tyw: mkI(5),
    tpt: mkI(5),
    tcd: 0,
    tin: { ammo: 0, as: null },
    cw: false,
    hpo: -1,
    he: null,
  };
  M.set(e.id, s);
  upg(e, s);
  return s;
}
function upg(e, s) {
  var c = inv(e),
    ups = [],
    sl = s.d.slots.upgrade || [];
  if (c)
    for (var i of sl) {
      var it = c.getItem(i);
      if (it && UPG[it.typeId]) ups.push(UPG[it.typeId]);
    }
  for (var k in SPOS) {
    var v = 1;
    for (var st = 0; st < 2; st++)
      for (var u of ups) {
        var x = u[k] || 0;
        if (x > 0 && st == 1) v += x;
        else if (x < 0 && st == 0) v *= x + 1;
      }
    s.u[k] = Math.max(0, v);
  }
}
function P(s, k) {
  var v = (s.d.props[k] || 0) * s.u[k];
  if (k == "engineSpeed") {
    v *= gc().speedMultiplier || 1;
    if (s.hk) v *= 0.85;
  }
  else if (k == "verticalSpeed") v *= Math.sqrt(gc().speedMultiplier || 1);
  else if (k == "lift" && s.d.cls == "airplane") v *= s.oof ? 1 : gc().liftAssist || 1;
  return v;
}
function PA(s, k) {
  return (s.d.props[k] || 0) + s.u[k] - 1;
}
function rmx(s) {
  return mm(mm(mY(rd(-s.yaw)), mX(rd(s.pit))), mZ(rd(s.rol)));
}
function rot(s) {
  var c = s.d.cls;
  return (
    c == "airship" || c == "warship" || c == "gyrodyne" || c == "quadrocopter"
  );
}
function fw(s) {
  if (rot(s)) return nm(v3(Math.sin(rd(-s.yaw)), 0, Math.cos(rd(s.yaw))));
  return mv(rmx(s), v3(0, 0, 1));
}
function rgt(s) {
  return nm(v3(Math.cos(rd(-s.yaw)), 0, Math.sin(rd(s.yaw))));
}
function tpd(s) {
  return mv(rmx(s), v3(0, 1, 0));
}
function sv(s) {
  return v3((s.lx - s.l2x) / 10, (s.ly - s.l2y) / 10, (s.lz - s.l2z) / 10);
}
function vl(s) {
  return v3(s.vx, s.vy, s.vz);
}

function vf(id) {
  var n = id.replace("minecraft:", "");
  if (FZ[n] !== undefined) return FZ[n];
  if (n.indexOf("crimson") >= 0 || n.indexOf("warped") >= 0) return 0;
  if (/(_log|_wood|_planks)$/.test(n)) return 300;
  if (/_hanging_sign$/.test(n)) return 800;
  if (/_sign$/.test(n)) return 200;
  if (/_slab$/.test(n) && WD.test(n)) return 150;
  if (
    /(_stairs|_trapdoor|_pressure_plate|_fence|_fence_gate)$/.test(n) &&
    WD.test(n)
  )
    return 300;
  if (/_door$/.test(n) && WD.test(n)) return 200;
  if (/_button$/.test(n) && WD.test(n)) return 100;
  if (/(_boat|_raft)$/.test(n)) return 1200;
  if (/_wool$/.test(n)) return 100;
  if (/_carpet$/.test(n)) return 67;
  if (/_sapling$/.test(n) || n == "mangrove_propagule") return 100;
  if (/_banner$/.test(n)) return 300;
  return 0;
}
function ft(it) {
  if (!it) return 0;
  var c = gc();
  if (c.fuelList && c.fuelList[it.typeId] !== undefined)
    return c.fuelList[it.typeId];
  if (c.acceptVanillaFuel) return vf(it.typeId);
  return 0;
}
function flw(e, s) {
  if (s.d.fuelType == "fat") return false;
  if (!gc().burnFuelInCreative && pcr(e)) return false;
  for (var f of s.fu) if (f > 900) return false;
  return true;
}
function ut(e, s) {
  var c = gc();
  if (s.wf) return 0;
  if (s.d.fuelType == "fat") {
    var p = rdr(e)[0];
    if (isP(p)) {
      var h = p.getComponent("minecraft:player.hunger");
      return h && h.currentValue > 5 ? 1 : 0;
    }
    return 1;
  }
  if (c.fuelConsumption == 0) return 1;
  if (!c.burnFuelInCreative && pcr(e)) return 1;
  if (!s.fu.length) return 1;
  var r = 0;
  for (var f of s.fu) if (f > 0) r++;
  return (r / s.fu.length) * (flw(e, s) ? 0.75 : 1);
}
function pw(e, s) {
  return s.ep.s * Math.sqrt(ut(e, s));
}
function fcn(s) {
  return s.tg * P(s, "fuel") * gc().fuelConsumption;
}
function psp(e, s) {
  var p = pw(e, s);
  if (s.d.cls == "airship" || s.d.cls == "warship")
    return p * (0.25 + Math.abs(s.pz.l));
  return p;
}
function ilv(e) {
  var b = gbl(e.dimension, e.location);
  return !!b && b.typeId.indexOf("lava") >= 0;
}
function lfe(s, dir, f) {
  var v = vl(s),
    fs = Math.max(0, dt(dir, v)),
    al = cl(dt(dir, nm(v)), 0, 1);
  return Math.min(1, fs * P(s, "lift") * 10 * f) * al;
}
function grv(e, s) {
  var c = s.d.cls;
  if (c == "airplane") {
    if (s.k == "bamboo_hopper" && s.fh > 0) return -0.04 * s.fh;
    var d = fw(s);
    return (1 - lfe(s, d, 1 - Math.abs(d.y))) * 0.04;
  }
  if (c == "gyrodyne") return (1 - pw(e, s)) * 0.04;
  return e.isInWater ? -0.04 : (1 - pw(e, s)) * 0.04;
}
function gdc(e, s) {
  var g = cl(grv(e, s) / 0.04, 0, 1),
    u = Math.min(1, P(s, "acceleration") * 0.5);
  return (P(s, "groundFriction") * g + (1 - g)) * (1 - u) + u;
}
function afr(e, s, rs) {
  var dec = 1 - P(s, "friction"),
    g = grv(e, s);
  if (ilv(e)) {
    g *= 0.125;
    dec = P(s, "lavaFriction");
  } else if (e.isInWater) {
    g *= 0.25;
    dec = P(s, "waterFriction");
  } else if (e.isOnGround) {
    dec = rs.length ? gdc(e, s) : 0.75;
  }
  var hd = P(s, "horizontalDecay"),
    vd = P(s, "verticalDecay");
  s.vx *= dec * hd;
  s.vy = s.vy * dec * vd - g;
  s.vz *= dec * hd;
  s.lg = g;
  var rf = dec * P(s, "rotationDecay");
  dI(s.px, 0, 1 - rf);
  dI(s.pz, 0, 1 - rf);
}
function gla(e, s, d, h) {
  var b = h * P(s, "glideFactor") * (1 - Math.abs(d.y));
  if (s.d.cls == "airplane") {
    var lm = Math.max(0, grv(e, s)) * Math.abs(d.y);
    b = cl(b, -lm, lm);
  }
  return b;
}
function cpw(e, s, d) {
  if (s.d.cls == "quadrocopter") return;
  var F = P(s, "friction");
  if (rot(s)) {
    var v = v3(s.vx, 0, s.vz),
      L2 = ln(v),
      dr = Math.abs(dt(d, nm(v))),
      n = nm(v),
      t = P(s, "lift"),
      q = ad(n, sc(ad(d, sc(n, -1)), t)),
      k = L2 * (dr * F + 1 - F);
    s.vx = q.x * k;
    s.vz = q.z * k;
    return;
  }
  var v2 = vl(s),
    L3 = ln(v2),
    dr2 = Math.abs(dt(d, nm(v2))),
    n2 = nm(v2),
    t2 = P(s, "lift") * (s.d.cls == "airplane" ? lfe(s, d, 1) : 1),
    q2 = ad(n2, sc(ad(d, sc(n2, -1)), t2)),
    k2 = L3 * (dr2 * F + 1 - F);
  s.vx = q2.x * k2;
  s.vy = q2.y * k2;
  s.vz = q2.z * k2;
}
function wnd(e, s) {
  var c = gc(),
    x = WX[e.dimension.id] || WeatherType.Clear,
    th = x == WeatherType.Thunder ? 1 : 0,
    rn = x != WeatherType.Clear ? 1 : 0,
    st =
      (c.windClearWeather +
        ln(vl(s)) +
        th * c.windThunderWeather +
        rn * c.windRainWeather) *
      P(s, "wind"),
    ms = P(s, "mass") || 1;
  return v3(cnz(s.tc / 20 / ms) * st, 0, cnz(s.tc / 21 / ms) * st);
}
function uvl(e, s, rs) {
  var d = fw(s),
    y = e.location.y,
    df = s.aly - y;
  if (s.aly != 0 && P(s, "glideFactor") > 0 && df != 0) {
    var a = gla(e, s, d, df);
    s.vx += d.x * a;
    s.vy += d.y * a;
    s.vz += d.z * a;
  }
  s.aly = y;
  cpw(e, s, d);
  afr(e, s, rs);
  var gp = P(s, "groundPitch");
  if (e.isOnGround) s.pit = (s.pit + gp) * 0.9 - gp;
  else if (!e.isInWater) {
    var x = wnd(e, s);
    s.pit += x.x;
    s.yaw += x.z;
    s.vx += x.x * 0.005;
    s.vz += x.z * 0.005;
  }
  if (s.k == "bamboo_hopper" && e.isInWater) s.pit = (s.pit + gp) * 0.9 - gp;
}
function stg(e, s, t) {
  var u = ut(e, s);
  if (u > 0 || t == 0) {
    if (u > 0 && s.tg == 0 && t > 0) {
      var l = e.location;
      e.dimension.playSound(
        "ia." + s.d.start,
        v3(l.x, l.y + s.d.size[1] * 0.5, l.z),
        { volume: 1.5, pitch: 1 },
      );
    }
    if (s.tg != t) {
      s.tg = t;
      e.setDynamicProperty("ia:tg", t);
    }
  }
}
function ub(e, s) {
  s.yaw -= P(s, "yawSpeed") * s.px.s;
  if (!e.isOnGround) s.pit += P(s, "pitchSpeed") * s.pz.s;
  s.pit *= 1 - PA(s, "stabilizer");
}
function uct(e, s, rs) {
  var c = s.d.cls,
    pi = rs[0],
    og = e.isOnGround;
  if (c == "quadrocopter") {
    if (isP(pi)) stg(e, s, 1);
    if (!og) s.pit += P(s, "pitchSpeed") * s.pz.s;
    s.pit *= 1 - PA(s, "stabilizer");
    var p = pw(e, s);
    s.vy += p * P(s, "verticalSpeed") * s.py.s;
    if (pi) {
      var df = (s.ap ? s.apw : pi.getRotation().y) - s.yaw;
      if (df > 180) df -= 360;
      else if (df < -180) df += 360;
      df *= P(s, "yawSpeed");
      if (Math.abs(df) < 60) s.yaw += df;
    }
    var t = Math.pow(p, 5) * P(s, "engineSpeed"),
      r = rgt(s),
      f = fw(s),
      a = t * s.px.s,
      b = t * s.pz.s;
    s.vx += r.x * a + f.x * b;
    s.vy += r.y * a + f.y * b;
    s.vz += r.z * a + f.z * b;
    return;
  }
  if (c == "airplane") {
    if (!rs.length) return;
    ub(e, s);
    var bk = Math.max(0, -s.my);
    if (s.my != 0) stg(e, s, cl(s.tg + 0.1 * s.my, 0, 1));
    if (bk > 0) {
      var f2 = 1 + bk * (P(s, "brakeFactor") - 1);
      s.vx *= f2;
      s.vy *= f2;
      s.vz *= f2;
    }
    var d = fw(s),
      es = P(s, "engineSpeed"),
      p2 = pw(e, s),
      t2 = p2 * p2 * es * 1.25,
      mxs = es * 500;
    if (mxs > 0) {
      var fs = Math.max(0, dt(vl(s), d)) * 20;
      t2 *= cl((1 - fs / mxs) / 0.25, 0, 1);
    }
    if (og) t2 *= 0.75;
    if (og && s.tg < 1)
      t2 = (P(s, "pushSpeed") / (1 + ln(vl(s)) * 5)) * (s.tx || 0) * (1 - p2);
    s.vx += d.x * t2;
    s.vy += d.y * t2;
    s.vz += d.z * t2;
    var fsp = Math.max(0, dt(vl(s), d));
    if (
      og &&
      s.tg > 0.4 &&
      p2 > 0.3 &&
      fsp > 0.17 &&
      ((s.lu || 0) > 0 || fsp > 0.3)
    ) {
      s.pit = Math.max(s.pit - 3, -14);
      s.vy = Math.max(s.vy, 0.07 + (fsp - 0.17) * 0.2);
      s.tko = 14;
    }
    if (s.tko > 0) {
      s.tko--;
      if (!og) s.vy = Math.max(s.vy, 0.025);
    }
    return;
  }
  ub(e, s);
  if (c == "airship" || c == "warship") {
    if (isP(pi)) stg(e, s, 1);
    var p3 = pw(e, s);
    s.vy += p3 * P(s, "verticalSpeed") * s.py.s;
    var d3 = fw(s),
      t3 = Math.pow(p3, 5) * P(s, "engineSpeed") * s.pz.s;
    s.vx += d3.x * t3;
    s.vy += d3.y * t3;
    s.vz += d3.z * t3;
    return;
  }
  if (c == "gyrodyne") {
    if (s.tg < 1) {
      stg(e, s, cl(s.tg + s.pz.v * 0.05 - 0.035, 0, 1));
      if (isP(pi) && ut(e, s) > 0)
        say(pi, {
          translate: "immersive_aircraft.gyrodyne_target",
          with: [String(Math.floor(s.tg * 100 + 0.5))],
        });
      if (s.tg == 1) {
        if (isP(pi))
          say(pi, { translate: "immersive_aircraft.gyrodyne_target_reached" });
        if (og) s.vy += 0.25;
      }
    }
    var p4 = pw(e, s),
      pv = p4 * P(s, "verticalSpeed") * s.py.s,
      tt = tpd(s);
    s.vx += tt.x * pv;
    s.vy += tt.y * pv;
    s.vz += tt.z * pv;
    var d4 = fw(s),
      sn = Math.sin(rd(s.pit)),
      t4 = p4 * p4 * P(s, "engineSpeed") * sn;
    if (og && s.tg < 1)
      t4 =
        (P(s, "pushSpeed") / (1 + ln(vl(s)) * 5)) *
        s.pz.s *
        (s.pz.s > 0 ? 1 : 0.5) *
        p4;
    s.vx += d4.x * t4;
    s.vy += d4.y * t4;
    s.vz += d4.z * t4;
  }
}
function abo(s) {
  var d = fw(s),
    t = (0.05 * s.bo) / 100;
  s.vx += d.x * t;
  s.vy += d.y * t;
  s.vz += d.z * t;
}
function cbo(e, s) {
  var c = inv(e);
  if (!c || s.bo > 0) return false;
  for (var i of s.d.slots.booster || []) if (c.getItem(i)) return true;
  return false;
}
function bst(e, s) {
  var c = inv(e),
    n = 0;
  for (var i of s.d.slots.booster || []) {
    var it = c.getItem(i);
    if (!it) continue;
    n += 1;
    if (it.amount > 1) {
      it.amount--;
      c.setItem(i, it);
    } else c.setItem(i);
  }
  s.bo = n * 50;
}
function cfu(s, c) {
  while (c > 0 && (c >= 1 || Math.random() < c)) {
    for (var i = 0; i < s.fu.length; i++) if (s.fu[i] > 0) s.fu[i]--;
    c--;
  }
}
function rfl(e, s, pi) {
  var c = inv(e),
    sl = s.d.slots.boiler || [];
  if (!c) return;
  for (var i = 0; i < s.fu.length; i++) {
    while (s.fu[i] <= 1000 && i < sl.length) {
      var it = c.getItem(sl[i]),
        t = ft(it);
      if (t <= 0) break;
      var rm =
        it.typeId == "minecraft:lava_bucket"
          ? new IS("minecraft:bucket", 1)
          : undefined;
      if (it.amount > 1) {
        it.amount--;
        c.setItem(sl[i], it);
      } else c.setItem(sl[i], rm);
      s.fu[i] += t;
      if (isP(pi)) sco("ia_fuel", pi, t);
    }
  }
}
function fms(e, s, pi) {
  if (!isP(pi)) return;
  var u = ut(e, s),
    ty = s.d.fuelType;
  if (u > 0 && flw(e, s)) {
    if (s.lfs != "L") {
      say(pi, { translate: "immersive_aircraft." + ty + ".low" });
      s.lfs = "L";
    }
  } else if (u > 0) s.lfs = "F";
  else if (s.lfs != "E") {
    say(pi, {
      translate:
        "immersive_aircraft." + ty + "." + (s.lfs == "F" ? "out" : "none"),
    });
    s.lfs = "E";
  }
}
function hwa(e, s) {
  var a = sv(s).y * 10,
    y = e.location.y,
    sl = SEA[e.dimension.id];
  if (sl === undefined) sl = 63;
  if (pw(e, s) >= 0.5 && a < -2 && y + a * 3 < sl) s.cu.PULL_UP = 40;
  if (y < e.dimension.heightRange.min) {
    s.cu.VOID = 10;
    s.mw = 6;
  }
  if (s.hp * 100 < 20) {
    s.cu.DAMAGED = 10;
    s.mw = 6;
  }
}

function wpu(e, s) {
  var c = inv(e),
    ws = s.d.slots.weapon || [];
  if (!c) return;
  for (var k = 0; k < ws.length; k++) {
    var it = c.getItem(ws[k]),
      id = it ? it.typeId : null,
      cu = s.wp[k];
    if (!id || !WPI[id]) {
      if (cu) delete s.wp[k];
      continue;
    }
    if (!cu || cu.id != id) {
      var ms = (s.d.mounts[k] || {})[WPI[id].mount] || [];
      s.wp[k] = {
        id: id,
        t: WPI[id].t,
        off: 0,
        ls: ms.map(function (m, i) {
          return { m: m, i: i, ammo: 0, as: null, cd: 0, rl: 0, lft: 0 };
        }),
      };
    }
  }
  var o = 0;
  for (var kk of Object.keys(s.wp).sort(function (a, b) {
    return a - b;
  }))
    if (s.wp[kk].t != "ap") s.wp[kk].off = o++;
  for (var k2 in s.wp) {
    var W = s.wp[k2];
    for (var q of W.ls) {
      if (W.t == "hc" || W.t == "bb") q.cd -= 0.05;
      if (W.t == "ts" && q.on && !gun(rdr(e), W.off)) q.on = false;
    }
  }
}
function gun(rs, o) {
  rs = rs.filter(isP);
  return rs.length ? rs[Math.max(0, rs.length - 1 - o)] : undefined;
}
function scp(e, s, p) {
  var rs = rdr(e);
  for (var k in s.wp) {
    var W = s.wp[k],
      g = gun(rs, W.off);
    if (W.t == "ts" && g && g.id == p.id)
      for (var q of W.ls) if (q.on) return true;
  }
  return false;
}
function spa(e, s, q, mp, n) {
  if (q.ammo < n) {
    var cs = [inv(e), hcn(e, s)];
    out: for (var c of cs) {
      if (!c) continue;
      for (var i = 0; i < c.size; i++) {
        var it = c.getItem(i);
        if (it && mp[it.typeId] !== undefined) {
          q.as = it.typeId;
          if (!pcr(e)) {
            q.ammo += mp[it.typeId];
            if (it.amount > 1) {
              it.amount--;
              c.setItem(i, it);
            } else c.setItem(i);
          }
          break out;
        }
      }
    }
  }
  if (pcr(e)) return true;
  if (q.ammo <= 0) {
    var pi = rdr(e)[0];
    if (isP(pi) && T - (s.oam || -999) > 40) {
      s.oam = T;
      say(pi, { translate: "immersive_aircraft.out_of_ammo" });
    }
    return false;
  }
  q.ammo -= n;
  return true;
}
function wps(e, s, mt, bo, bl, d) {
  var lp = ad(mv(mt.mat, bo), mt.pos),
    wp = ad(mv(rmx(s), lp), e.location);
  return ad(wp, sc(d, bl));
}
function sht(d, vel, inc) {
  var n = nm(d),
    k = 0.0172275 * inc;
  return v3(
    (n.x + (Math.random() - Math.random()) * k) * vel,
    (n.y + (Math.random() - Math.random()) * k) * vel,
    (n.z + (Math.random() - Math.random()) * k) * vel,
  );
}
function mzl(e, pos, v) {
  var m = new MolangVariableMap();
  m.setVector3("variable.dir", v);
  spt(e.dimension, "ia:muzzle", pos, m);
}
function frc(e, s, mt, d) {
  var pos = wps(e, s, mt, v3(0, 0.825, -0.375), 1, d),
    spd = sv(s),
    v = ad(sht(d, 4 * (s.u.weaponRange || 1), (s.u.weaponSpread || 1)), spd),
    b = e.dimension.spawnEntity((bcp(), "ia:bullet"), pos),
    pi = rdr(e)[0];
  b.applyImpulse(v);
  BU.push(
    bul(b, v, pi, e, s, gc().rotaryCannonDamage),
  );
  mzl(e, pos, ad(sc(nm(d), 0.25), spd));
  e.dimension.playSound("ia.cannon", e.location, {
    volume: 1,
    pitch: Math.random() * 0.2 + 0.9,
  });
}
function fhc(e, s, q, d, mt, vel, inc) {
  var pos = wps(e, s, mt, v3(0, 0.3, 0), 1.25, d),
    spd = sv(s),
    v = ad(sht(v3(d.x, d.y + 0.1, d.z), vel, inc), spd),
    a = e.dimension.spawnEntity("minecraft:arrow", pos),
    pr = a.getComponent("minecraft:projectile"),
    pi = rdr(e)[0];
  if (pr) {
    if (pi) pr.owner = pi;
    pr.shoot(v);
  } else a.applyImpulse(v);
  mzl(e, pos, ad(sc(d, 0.25), spd));
  e.dimension.playSound("crossbow.shoot", e.location, {
    volume: 1,
    pitch: Math.random() * 0.2 + 0.9,
  });
}
function fbb(e, s, q, d, mt) {
  var pos = wps(e, s, mt, v3(0, -0.8, 0), 0.25, d),
    spd = sv(s),
    id = q.as || "minecraft:tnt",
    en = (gc().bombBayEntity || {})[id] || "ia:tiny_tnt",
    x = e.dimension.spawnEntity(en, pos);
  if (en == "ia:tiny_tnt") {
    TN.push({ e: x, vx: spd.x, vy: spd.y, vz: spd.z, f: 80, pl: null });
    x.setProperty("ia:fuse", 80);
  }
  x.applyImpulse(spd);
  mzl(e, pos, ad(sc(d, 0.25), spd));
  e.dimension.playSound("crossbow.shoot", e.location, {
    volume: 1,
    pitch: Math.random() * 0.2 + 0.9,
  });
}
function cfi(e, s, W, q, ix, p) {
  if (AF && !afw(W)) return;
  var mt = { pos: v3(q.m.x, q.m.y, q.m.z), mat: q.m.matrix };
  if (W.t == "rc") {
    var pq = pst(p),
      au = AF && AF.rc && pq.rcT >= T - 4;
    if (AF && !AF.v && !au) return;
    var o = q.rl;
    q.rl += 0.25;
    if (Math.floor(o) != Math.floor(q.rl)) {
      if (spa(e, s, q, gc().gunpowderAmmunition, 10))
        frc(e, s, mt, au ? nm(ad(pq.rcp, sc(ad(mv(rmx(s), mt.pos), e.location), -1))) : vdr(p, e, 4 * (s.u.weaponRange || 1)));
    }
  } else if (W.t == "hc") {
    if (q.cd <= 0) {
      q.cd = 1;
      var d = mv(rmx(s), mv(q.m.matrix, v3(0, 0, 1)));
      if (spa(e, s, q, gc().arrowAmmunition, 50))
        fhc(e, s, q, d, mt, gc().heavyCrossBowVelocity, 0);
    }
  } else if (W.t == "bb") {
    if (q.cd <= 0) {
      q.cd = 1;
      var d2 = mv(rmx(s), mv(q.m.matrix, v3(0, 1, 0)));
      if (spa(e, s, q, gc().bombBayAmmunition, 20)) fbb(e, s, q, d2, mt);
    }
  } else if (W.t == "ts") {
    var pq = pst(p);
    if (q.sw !== pq.sw) {
      q.sw = pq.sw;
      q.on = !q.on;
    }
  } else if (WPI[W.id].kind) xfi(e, s, W, q, mt, p);
}
var BMB = { bomb: 1, cluster: 1, guided: 1, torpedo: 1, depth: 1 };
var AF = null;
function afw(W) {
  var d = WPI[W.id];
  if (!d || W.t == "ts" || W.t == "bb" || W.t == "ap" || BMB[d.kind] || d.kind == "flare" || d.kind == "smoke")
    return false;
  if (W.t == "rc") return AF.v || !!AF.rc;
  return d.mount == "FRONT" ? AF.f : d.mount == "ROTATING" ? AF.v : false;
}
function hrc(e, s, p) {
  var rs = rdr(e);
  for (var k in s.wp) {
    if (s.wp[k].t != "rc") continue;
    var g = gun(rs, s.wp[k].off);
    if (g && g.id == p.id) return true;
  }
  return false;
}
function rca(e, s, p) {
  var h = p.getHeadLocation(),
    dm = p.dimension,
    lq = pst(p).lk,
    b = null,
    bs = 1e9,
    cs = [],
    vs = 4 * (s.u.weaponRange || 1);
  var lt = lq ? w.getEntity(lq) : undefined;
  if (lt && lt.isValid && lt.dimension.id == dm.id) cs.push(lt);
  for (var x of dm.getEntities({ location: h, maxDistance: 64, families: ["monster"] })) cs.push(x);
  for (var a of AL) if (a.d == dm.id && a.e.isValid && a.e.id != e.id && rdr(a.e).some(isP)) cs.push(a.e);
  for (var t of cs) {
    if (!tok(t, e, p) || rdo(t) === e || (isA(t) && rdr(t).some(function (y) {
      return y.id == p.id;
    })))
      continue;
    var to = ad(tgc(t), sc(h, -1)),
      dd = ln(to),
      sc0 = dd * (t.id == lq ? 0.3 : 1);
    if (dd < 2 || dd > 64 || sc0 >= bs || to.y / dd < -0.9) continue;
    try {
      if (dm.getBlockFromRay(h, nm(to), { maxDistance: dd - 1, includeLiquidBlocks: false, includePassableBlocks: false })) continue;
    } catch (z) { }
    b = t;
    bs = sc0;
  }
  if (!b) return null;
  var c = tgc(b),
    rv = ad(tvl(b), sc(sv(s), -1)),
    tt = ln(ad(c, sc(h, -1))) / vs;
  for (var i = 0; i < 3; i++) tt = ln(ad(ad(c, sc(rv, tt)), sc(h, -1))) / vs;
  return ad(c, sc(rv, tt));
}
function afm(e, s, p, mo) {
  var o = { v: false, f: false },
    h = p.getHeadLocation(),
    d = p.getViewDirection(),
    l0 = e.location,
    fw = mv(rmx(s), v3(0, 0, 1)),
    lq = pst(p).lk,
    lt = lq ? w.getEntity(lq) : undefined;
  if (lt && lt.isValid && lt.dimension.id == p.dimension.id && tok(lt, e, p)) aft(o, lt, h, d, l0, fw);
  if (mo) for (var x of p.dimension.getEntities({ location: h, maxDistance: 56, families: ["monster"] })) {
    if (!x.isValid || x.id == e.id || rdo(x) === e) continue;
    var l = x.location,
      dx = l.x - h.x,
      dy = l.y + 0.9 - h.y,
      dz = l.z - h.z,
      dd = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dd > 2 && (dx * d.x + dy * d.y + dz * d.z) / dd > 0.985) o.v = true;
    var fx = l.x - l0.x,
      fy = l.y + 0.9 - l0.y,
      fz = l.z - l0.z,
      fd = Math.sqrt(fx * fx + fy * fy + fz * fz);
    if (fd > 3 && (fx * fw.x + fy * fw.y + fz * fw.z) / fd > 0.97) o.f = true;
    if (o.v && o.f) break;
  }
  return o;
}
var OK = {
  rocket: 0,
  missile: 1,
  bomb: 2,
  bomblet: 3,
  torpedo: 4,
  depth: 5,
  shell: 6,
  flare: 7,
};
function bul(b, v, pi, e, s, dmg, big) {
  return {
    e: b,
    vx: v.x,
    vy: v.y,
    vz: v.z,
    ow: pi ? pi.id : undefined,
    ve: e.id,
    lf: 0,
    lm: Math.round(600 * (s.u.weaponRange || 1)),
    dmg: dmg * (s.u.weaponDamage || 1),
    ap: s.u.armorPiercing > 1.5,
    he: s.u.explosiveRounds > 1.5,
    fi: s.u.incendiary > 1.5,
    big: !!big,
  };
}
function xfi(e, s, W, q, mt, p) {
  var d = WPI[W.id],
    k = d.kind,
    u = s.u,
    bb = BMB[k] && u.bombBay > 1.5 ? 2 : 1;
  if (T < (q.nx || 0)) return;
  q.nx = (q.nx && T - q.nx < 2 ? q.nx : T) + 20 / (d.rate * (u.weaponRate || 1) * bb);
  var am = {};
  for (var id in d.ammo) am[id] = Math.max(1, Math.round(d.ammo[id] * (u.weaponAmmo || 1) * bb));
  if (!spa(e, s, q, am, 1)) return;
  var R = rmx(s),
    sv0 = sv(s),
    pi = rdr(e)[0],
    dm = e.dimension,
    fwd = mv(R, mv(q.m.matrix, v3(0, 0, 1))),
    rng = u.weaponRange || 1,
    spr = u.weaponSpread || 1;
  if (k == "gun") {
    var ad0 = vdr(p, e, d.spd * rng),
      pos = wps(e, s, mt, v3(0, d.big ? 0.42 : 0.35, 0), d.big ? 1.1 : 0.8, ad0),
      v = ad(sht(ad0, d.spd * rng, d.inc * spr), sv0),
      b = dm.spawnEntity((bcp(), "ia:bullet"), pos);
    b.applyImpulse(v);
    BU.push(bul(b, v, p, e, s, d.dmg, d.big));
    mzl(e, pos, ad(sc(nm(ad0), 0.25), sv0));
    dm.playSound("ia.cannon", e.location, {
      volume: 0.8,
      pitch: (d.big ? 0.75 : 1.25) + Math.random() * 0.15,
    });
    return;
  }
  if (k == "flare") {
    var fp = wps(e, s, mt, v3(0, -0.4, 0), 0, fwd);
    for (var f = 0; f < 2; f++)
      ord(e, s, "flare", fp, ad(sc(sv0, 0.4), v3((Math.random() - 0.5) * 0.4, -0.1, (Math.random() - 0.5) * 0.4)), p, { g: 0.008, dr: 0.97, lf: 100 });
    dm.playSound("fire.ignite", e.location, { volume: 1, pitch: 1.4 });
    return;
  }
  if (k == "smoke") {
    SM.push({ ve: e.id, t: 40 });
    dm.playSound("random.fizz", e.location, { volume: 1, pitch: 0.6 });
    return;
  }
  if (BMB[k]) {
    var bp = wps(e, s, mt, v3(0, -0.45, 0), 0, fwd);
    if (k == "torpedo" || k == "depth")
      ord(e, s, k, bp, sv0, p, { g: 0.04, dr: 0.99, dmg: d.dmg, exp: d.exp, brk: d.brk, spd: d.spd || 1, hd: nm(v3(fwd.x, 0, fwd.z)) });
    else
      ord(e, s, k == "cluster" ? "bomb" : "bomb", bp, sv0, p, {
        g: 0.04,
        dr: 0.99,
        dmg: d.dmg,
        exp: d.exp,
        brk: d.brk,
        cl: k == "cluster" ? d.n || 7 : 0,
        gd: k == "guided" ? p.id : undefined,
      });
    dm.playSound("crossbow.shoot", e.location, { volume: 1, pitch: 0.7 });
    return;
  }
  var mp = wps(e, s, mt, v3(0, 0.3, 0), 1.2, fwd),
    lv = ad(sht(fwd, d.spd * rng, (d.inc || 0) * spr), sv0);
  if (k == "shell") {
    ord(e, s, "shell", mp, lv, p, { g: d.grav || 0.012, dr: 0.995, dmg: d.dmg * (u.weaponDamage || 1), exp: d.exp, brk: d.brk });
    mzl(e, mp, ad(sc(fwd, 0.3), sv0));
    dm.playSound("random.explode", e.location, { volume: 0.6, pitch: 1.6 });
  } else if (k == "rocket") {
    ord(e, s, "rocket", mp, lv, p, { g: 0.004, dr: 1, acc: 0.12, mx: 3.5 * rng, dmg: d.dmg, exp: d.exp, brk: d.brk, lf: 120 });
    dm.playSound("firework.launch", e.location, { volume: 1, pitch: 0.8 });
  } else if (k == "heat" || k == "radar") {
    var tg = null,
      lt0 = pst(p).lk ? w.getEntity(pst(p).lk) : undefined;
    if (lt0 && lt0.isValid && tok(lt0, e, p)) tg = lt0.id;
    else if (k == "radar") {
      try {
        for (var h of p.getEntitiesFromViewDirection({ maxDistance: 160 }))
          if (tok(h.entity, e, p)) {
            tg = h.entity.id;
            break;
          }
      } catch (x) { }
    } else tg = hst(dm, mp, fwd, e, p);
    ord(e, s, "missile", mp, lv, p, { g: 0, dr: 1, acc: 0.1, mx: 3.6 * rng, dmg: d.dmg, exp: d.exp, brk: d.brk, lf: 160, tg: tg, ht: k == "heat" });
    dm.playSound("firework.launch", e.location, { volume: 1, pitch: 0.6 });
  }
}
function tok(x, e, p) {
  if (!x || !x.isValid || x.id == e.id || x.id == p.id || pvx(x, p.id)) return false;
  if (!x.getComponent("minecraft:health")) return false;
  var r = rdo(x);
  if (r && r.id == e.id) return false;
  return !x.typeId.startsWith("ia:") || isA(x);
}
function hst(dm, pos, fwd, e, p) {
  var best = null,
    bd = 1e9;
  for (var f of FL) {
    if (!f.e.isValid) continue;
    var df = ad(f.e.location, sc(pos, -1)),
      lf = ln(df);
    if (lf < 48 && dt(nm(df), fwd) > 0.5 && lf < bd) {
      bd = lf;
      best = f.e.id;
    }
  }
  if (best) return best;
  for (var x of dm.getEntities({ location: pos, maxDistance: 80 })) {
    if (!tok(x, e, p)) continue;
    var dd = ad(x.location, sc(pos, -1)),
      l2 = ln(dd);
    if (l2 < 3 || dt(nm(dd), fwd) < 0.82) continue;
    if (l2 < bd) {
      bd = l2;
      best = x.id;
    }
  }
  return best;
}
function ord(e, s, kind, pos, v, p, o) {
  var x;
  while (OR.length >= 96) {
    var oo = OR.shift();
    try {
      if (oo.e.isValid) oo.e.remove();
    } catch (z) { }
  }
  try {
    x = e.dimension.spawnEntity("ia:ordnance", pos);
  } catch (z) {
    return;
  }
  x.setProperty("ia:kind", OK[kind]);
  var r = Object.assign(
    { e: x, k: kind, vx: v.x, vy: v.y, vz: v.z, ow: p ? p.id : undefined, ve: e.id, lf: 0, iw: 0, fi: s && s.u.incendiary > 1.5, brk2: !!gc().heavyWeaponsBreakBlocks },
    o,
  );
  r.lm = r.lf || 400;
  r.lf = 0;
  OR.push(r);
  if (kind == "flare") FL.push(r);
  x.applyImpulse(v);
}
function boom(o, l, hit) {
  var dm = o.e.dimension,
    ow = o.ow ? w.getEntity(o.ow) : undefined;
  if (hit && hit.isValid) hmk(ow, hit);
  if (o.exp) xqa(o.ve, l, o.exp);
  if (hit && hit.isValid && o.dmg)
    try {
      hit.applyDamage(
        o.dmg,
        ow ? { damagingEntity: ow, damagingProjectile: o.e } : { cause: EDC.projectile },
      );
      if (o.fi) hit.setOnFire(5, true);
    } catch (x) { }
  if (o.exp)
    cex(dm, l, o.exp, {
      breaksBlocks: !!o.brk && o.brk2 && w.gameRules.mobGriefing,
      causesFire: !!o.fi,
    });
}
function tor() {
  for (var i = OR.length - 1; i >= 0; i--) {
    var o = OR[i],
      e = o.e;
    if (!e.isValid) {
      OR.splice(i, 1);
      continue;
    }
    o.lf++;
    var l = e.location,
      dm = e.dimension,
      iw = e.isInWater,
      v = v3(o.vx, o.vy, o.vz);
    if (o.k == "flare") {
      if (o.lf > o.lm) {
        e.remove();
        OR.splice(i, 1);
        continue;
      }
    } else if (o.k == "torpedo" && iw) {
      o.iw++;
      var hs = o.spd * 0.6;
      v = v3(o.hd.x * hs, o.iw < 5 ? -0.05 : 0.02, o.hd.z * hs);
    } else if (o.k == "depth" && iw) {
      o.iw++;
      v = v3(v.x * 0.8, -0.15, v.z * 0.8);
      if (o.iw > 40) {
        boom(o, l, null);
        e.remove();
        OR.splice(i, 1);
        continue;
      }
    } else {
      v = v3(v.x * o.dr, (v.y - o.g) * o.dr, v.z * o.dr);
      if (o.acc && ln(v) < o.mx) v = ad(v, sc(nm(v), o.acc));
      if (o.tg) {
        var t = w.getEntity(o.tg);
        if (o.ht && o.lf % 10 == 0) {
          for (var f of FL)
            if (f.e.isValid && ln(ad(f.e.location, sc(l, -1))) < 40) {
              o.tg = f.e.id;
              t = f.e;
              break;
            }
        }
        if (t && t.isValid) {
          var th = isA(t) ? HS[t.typeId.slice(3)] || [2.5, 0.6] : [2.5, 0.6],
            to = ad(ad(t.location, v3(0, th[1], 0)), sc(l, -1)),
            sp = ln(v);
          if (ln(to) < th[0]) {
            boom(o, t.location, t.typeId == "ia:ordnance" ? null : t);
            e.remove();
            OR.splice(i, 1);
            continue;
          }
          v = sc(nm(ad(nm(v), sc(nm(to), 0.16))), sp);
        }
      }
      if (o.gd) {
        var gp = w.getEntity(o.gd);
        if (gp && gp.isValid) {
          var bh = null;
          try {
            bh = gp.getBlockFromViewDirection({ maxDistance: 220 });
          } catch (x) { }
          if (bh) {
            var aim = ad(bh.block.location, sc(l, -1)),
              hz = Math.sqrt(v.x * v.x + v.z * v.z) + 0.05,
              n2 = nm(v3(aim.x, 0, aim.z));
            v = v3(v.x * 0.9 + n2.x * hz * 0.1, v.y, v.z * 0.9 + n2.z * hz * 0.1);
          }
        }
      }
      if (o.cl && (o.lf > 14 || l.y - o.gy0 < 12)) {
        for (var c = 0; c < o.cl; c++)
          ord(w.getEntity(o.ve) || e, null, "bomblet", l, ad(v, v3((Math.random() - 0.5) * 0.7, Math.random() * 0.2, (Math.random() - 0.5) * 0.7)), o.ow ? w.getEntity(o.ow) : null, {
            g: 0.04,
            dr: 0.98,
            dmg: o.dmg,
            exp: o.exp,
            brk: false,
          });
        e.remove();
        OR.splice(i, 1);
        continue;
      }
    }
    if (o.cl && o.gy0 === undefined) {
      o.gy0 = l.y + 99;
      try {
        var gh = dm.getBlockFromRay(l, v3(0, -1, 0), { maxDistance: 256 });
        if (gh) o.gy0 = gh.block.location.y;
      } catch (x) { }
    }
    if (o.k == "flare") v = v3(v.x * o.dr, (v.y - o.g) * o.dr, v.z * o.dr);
    var L2 = ln(v),
      n = nm(v),
      hit = null,
      hd = 1e9;
    if (L2 > 0 && o.k != "flare") {
      try {
        for (var h2 of dm.getEntitiesFromRay(l, n, { maxDistance: Math.ceil(L2) + 1 })) {
          var x2 = h2.entity;
          if (!x2 || x2.id == e.id || x2.id == o.ow || x2.id == o.ve || x2.typeId == "minecraft:item" || x2.typeId == "ia:bullet" || x2.typeId == "ia:ordnance" || pvx(x2, o.ow))
            continue;
          var ro = rdo(x2);
          if (ro && ro.id == o.ve) continue;
          if (h2.distance <= L2 + 0.5) {
            hit = x2;
            hd = h2.distance;
          }
          break;
        }
      } catch (x) { }
      var ah2 = ahs(dm.id, l, n, L2, o.ve, o.ow);
      if (ah2 && ah2.d < hd) {
        hd = ah2.d;
        hit = ah2.e;
      }
      try {
        var bh2 = dm.getBlockFromRay(l, n, {
          maxDistance: Math.max(1, Math.ceil(L2)),
          includeLiquidBlocks: o.k != "torpedo" && o.k != "depth",
          includePassableBlocks: false,
        });
        if (bh2) {
          var bd2 = ln(ad(hlp(bh2.block, bh2.faceLocation), sc(l, -1)));
          if (bd2 <= L2 && bd2 < hd) {
            hd = bd2;
            hit = "b";
          }
        }
      } catch (x) { }
    }
    if (hit || o.lf > o.lm) {
      if (o.k != "flare") boom(o, hit && hit != "b" ? hit.location : l, hit != "b" ? hit : null);
      e.remove();
      OR.splice(i, 1);
      continue;
    }
    o.vx = v.x;
    o.vy = v.y;
    o.vz = v.z;
    try {
      e.setRotation({ x: 0, y: (Math.atan2(-v.x, v.z) * 180) / Math.PI });
      e.setProperty("ia:opitch", cl((-Math.asin(cl(v.y / (L2 || 1), -1, 1)) * 180) / Math.PI, -90, 90));
    } catch (x) { }
    var cv = e.getVelocity();
    e.applyImpulse(v3(v.x - cv.x, v.y - cv.y, v.z - cv.z));
  }
  for (var j = FL.length - 1; j >= 0; j--) if (!FL[j].e.isValid) FL.splice(j, 1);
  for (var m = SM.length - 1; m >= 0; m--) {
    var sm = SM[m],
      ve = w.getEntity(sm.ve);
    if (!ve || !ve.isValid || --sm.t < 0) {
      SM.splice(m, 1);
      continue;
    }
    var vl2 = ve.location;
    for (var q = 0; q < 3; q++)
      spt(ve.dimension, "minecraft:campfire_tall_smoke_particle", v3(vl2.x + (Math.random() - 0.5) * 3, vl2.y + Math.random() * 2, vl2.z + (Math.random() - 0.5) * 3));
  }
}
function trm(s) {
  return mm(mY(rd(-s.tyw.v)), mX(rd(s.tpt.v)));
}
function gnp(s) {
  var y = rd(s.tyw.s),
    p = rd(s.tpt.s),
    o1 = v3(0, 0.5, 2),
    q = ad(mv(mY(-y), ad(v3(0, 0.5, 2.5), sc(o1, -1))), o1),
    o2 = v3(0, 0.5, 0.9);
  return ad(mv(mX(p), ad(q, sc(o2, -1))), o2);
}
function fir(e, s, p) {
  var rs = rdr(e);
  for (var ka in s.wp)
    if (s.wp[ka].t == "ap" && rs[0] && rs[0].id == p.id) {
      var pa = pst(p);
      if (pa.us === pa.sw && s.aps !== pa.sw) {
        s.aps = pa.sw;
        apo(e, s, p, !s.ap);
      }
    }
  if (s.k == "warship" && rs[1] && rs[1].id == p.id) {
    if (s.tcd <= 0) {
      s.tcd = 1;
      var tr = trm(s),
        dd = mv(rmx(s), mv(tr, v3(0, 0, 1)));
      if (spa(e, s, s.tin, gc().arrowAmmunition, 50))
        fhc(e, s, s.tin, dd, { pos: gnp(s), mat: tr }, 5, 0);
    }
    return;
  }
  var mine = false,
    sel = wsl(p, e, s);
  for (var k of Object.keys(s.wp).sort(function (a, b) {
    return a - b;
  })) {
    var W = s.wp[k],
      ix = 0;
    if (sel && W.id != sel) continue;
    for (var q of W.ls) {
      var g = gun(rs, W.off);
      if (g && g.id == p.id) {
        cfi(e, s, W, q, ix++, p);
        mine = true;
      }
    }
  }
  if (!mine && s.u.gunnerStations > 1.5 && rs[0] && rs[0].id != p.id) gcs(e, s, p);
}
function gcs(e, s, p) {
  var q = (s.gq = s.gq || {});
  q[p.id] = q[p.id] || { ammo: 0, as: null };
  var g = q[p.id];
  if (T < (g.nx || 0)) return;
  g.nx = (g.nx && T - g.nx < 2 ? g.nx : T) + 2 / (s.u.weaponRate || 1);
  if (!spa(e, s, g, { "minecraft:gunpowder": Math.round(24 * (s.u.weaponAmmo || 1)) }, 1)) return;
  var d = vdr(p, e, 4.5 * (s.u.weaponRange || 1)),
    h = p.getHeadLocation(),
    pos = v3(h.x + d.x * 1.2, h.y + d.y * 1.2, h.z + d.z * 1.2),
    v = ad(sht(d, 4.5 * (s.u.weaponRange || 1), 1.6 * (s.u.weaponSpread || 1)), sv(s)),
    b = e.dimension.spawnEntity((bcp(), "ia:bullet"), pos);
  b.applyImpulse(v);
  BU.push(bul(b, v, p, e, s, 2.5));
  e.dimension.playSound("ia.cannon", e.location, { volume: 0.6, pitch: 1.3 + Math.random() * 0.1 });
}
function hkt(e, s) {
  if (!s.hk) return;
  var x = w.getEntity(s.hk);
  if (!x || !x.isValid || !(s.u.cargoHooks > 1.5 || s.u.towHook > 1.5)) {
    s.hk = null;
    return;
  }
  var l = e.location;
  try {
    if (isA(x)) {
      var xs = gs(x);
      if (rdr(x).length || xs.hk) {
        s.hk = null;
        return;
      }
      xs.vx = xs.vy = xs.vz = 0;
      xs.yaw = s.yaw;
      x.teleport(v3(l.x, l.y - 2.5 - xs.d.size[1], l.z), { dimension: e.dimension, keepVelocity: false });
      return;
    }
    x.teleport(v3(l.x, l.y - 3.2, l.z), { dimension: e.dimension, keepVelocity: false });
  } catch (z) { }
}
function hko(e, s, p) {
  if (s.hk) {
    s.hk = null;
    say(p, { translate: "ia.hook.released" });
    return;
  }
  var l = e.location,
    best = null,
    bd = 1e9;
  var tw = hs2(s, "towHook");
  for (var x of e.dimension.getEntities({ location: v3(l.x, l.y - 3, l.z), maxDistance: tw ? 9 : 6 })) {
    if (x.id == e.id || isP(x)) continue;
    if (isA(x)) {
      if (!tw || rdr(x).length || blk(p, x) || gs(x).hk) continue;
    } else if (x.typeId.startsWith("ia:")) continue;
    if (!hs2(s, "cargoHooks") && (x.typeId == "minecraft:item" || x.typeId == "minecraft:xp_orb")) continue;
    var ro = rdo(x);
    if (ro) continue;
    var dd = ln(ad(x.location, sc(l, -1)));
    if ((tw || x.location.y < l.y) && dd < bd) {
      bd = dd;
      best = x;
    }
  }
  if (!best) {
    say(p, { translate: "ia.hook.none" });
    return;
  }
  s.hk = best.id;
  say(p, { translate: "ia.hook.hooked", with: { rawtext: [{ translate: "entity." + best.typeId.replace("minecraft:", "") + ".name" }] } });
}
var LB = null;
function lbp() {
  if (LB) return LB;
  try {
    LB = BlockPermutation.resolve("minecraft:light_block_15");
  } catch (x) {
    try {
      LB = BlockPermutation.resolve("minecraft:light_block", { block_light_level: 15 });
    } catch (y) {
      LB = 0;
    }
  }
  return LB;
}
function wst(e, s, rs) {
  s.tcd -= 0.05;
  var g = rs[1];
  if (g) {
    uI(s.tyw, cl(wr(g.getRotation().y - s.yaw), -75, 75));
    uI(s.tpt, cl(g.getRotation().x, -30, 30));
  } else {
    uI(s.tyw, 0);
    uI(s.tpt, 0);
  }
}

function tbu() {
  for (var i = BU.length - 1; i >= 0; i--) {
    var b = BU[i],
      e = b.e;
    if (!e.isValid) {
      BU.splice(i, 1);
      continue;
    }
    b.lf++;
    var p = e.location,
      v = v3(b.vx, b.vy, b.vz),
      L2 = ln(v),
      n = nm(v),
      dm = e.dimension,
      hit = null,
      hd = 1e9;
    if (L2 > 0) {
      var hs = dm.getEntitiesFromRay(p, n, { maxDistance: Math.ceil(L2) + 1 });
      for (var h of hs) {
        var x = h.entity;
        if (
          !x ||
          x.id == e.id ||
          x.id == b.ow ||
          x.id == b.ve ||
          x.typeId == "minecraft:item" ||
          x.typeId == "minecraft:xp_orb" ||
          x.typeId == "ia:bullet" ||
          x.typeId == "ia:cargo_hold" ||
          x.typeId == "ia:stash" ||
          pvx(x, b.ow)
        )
          continue;
        var ro = rdo(x);
        if (ro && ro.id == b.ve) continue;
        if (h.distance <= L2 && h.distance < hd) {
          hd = h.distance;
          hit = x;
        }
        break;
      }
      var ah = ahs(dm.id, p, n, L2, b.ve, b.ow);
      if (ah && ah.d < hd) {
        hd = ah.d;
        hit = ah.e;
      }
      var bh;
      try {
        bh = dm.getBlockFromRay(p, n, {
          maxDistance: Math.max(1, Math.ceil(L2)),
          includeLiquidBlocks: false,
          includePassableBlocks: false,
        });
      } catch (x) {
        bh = undefined;
      }
      if (bh) {
        var bd = ln(ad(hlp(bh.block, bh.faceLocation), sc(p, -1)));
        if (bd <= L2 && bd < hd) {
          hd = bd;
          hit = "b";
        }
      }
    }
    if (hit || b.lf > (b.lm || 600)) {
      if (hit && hit != "b") {
        var ow = b.ow ? w.getEntity(b.ow) : undefined;
        var dg = b.dmg === undefined ? gc().rotaryCannonDamage : b.dmg;
        hmk(ow, hit);
        if (b.ap && (isP(hit) || hit.getComponent("minecraft:equippable")))
          dg *= 1.3;
        hit.applyDamage(
          dg,
          ow
            ? { damagingEntity: ow, damagingProjectile: e }
            : { cause: EDC.projectile },
        );
        if (b.fi)
          try {
            hit.setOnFire(4, true);
          } catch (x) { }
      }
      if (hit && b.he) xqa(b.ve, e.location, b.big ? 1.6 : 1);
      if (hit && b.he)
        cex(e.dimension, e.location, b.big ? 1.6 : 1, {
          breaksBlocks: false,
          causesFire: !!b.fi,
        });
      e.remove();
      BU.splice(i, 1);
      continue;
    }
    var f = e.isInWater ? 0.8 : 0.95;
    v = sc(ad(v, sc(n, 0.1)), f);
    if (v.x * v.x + v.y * v.y + v.z * v.z < 0.1) {
      e.remove();
      BU.splice(i, 1);
      continue;
    }
    b.vx = v.x;
    b.vy = v.y;
    b.vz = v.z;
    var cv = e.getVelocity();
    e.applyImpulse(v3(v.x - cv.x, v.y - cv.y, v.z - cv.z));
  }
}
function ttn() {
  for (var i = TN.length - 1; i >= 0; i--) {
    var t = TN[i],
      e = t.e;
    if (!e.isValid) {
      TN.splice(i, 1);
      continue;
    }
    var og = e.isOnGround,
      l = e.location;
    if (t.pl) {
      var ay = l.y - t.pl.y,
        ax = l.x - t.pl.x,
        az = l.z - t.pl.z;
      if (Math.abs(ay - t.vy) > 1e-3 && Math.abs(ay) < Math.abs(t.vy)) t.vy = 0;
      if (Math.abs(ax - t.vx) > 1e-3 && Math.abs(ax) < Math.abs(t.vx)) t.vx = 0;
      if (Math.abs(az - t.vz) > 1e-3 && Math.abs(az) < Math.abs(t.vz)) t.vz = 0;
    }
    t.vy -= 0.04;
    t.vx *= 0.98;
    t.vy *= 0.98;
    t.vz *= 0.98;
    if (og) {
      t.vx *= 0.7;
      t.vy *= -0.5;
      t.vz *= 0.7;
    }
    t.f -= og ? 5 : 1;
    if (t.f <= 0) {
      var dm = e.dimension;
      e.remove();
      TN.splice(i, 1);
      cex(dm, v3(l.x, l.y + 0.0234, l.z), 4, {
        breaksBlocks: !!gc().weaponsAreDestructive,
        causesFire: false,
      });
      continue;
    }
    e.setProperty("ia:fuse", Math.round(cl(t.f, -10, 200)));
    spt(e.dimension, "minecraft:basic_smoke_particle", v3(l.x, l.y + 0.5, l.z));
    t.pl = l;
    var cv = e.getVelocity();
    e.applyImpulse(v3(t.vx - cv.x, t.vy - cv.y, t.vz - cv.z));
  }
}

function cen(id) {
  var r = gc().canEnter || {};
  if (r[id] !== undefined) return !!r[id];
  var ok = false;
  for (var k in r) {
    if (k.charAt(0) != "#") continue;
    if (
      (k == "#water_animals" || k == "#immersive_aircraft:water_animals") &&
      WAN.indexOf(id) >= 0
    ) {
      if (!r[k]) return false;
      ok = true;
    }
  }
  return ok || !!gc().defaultCanEnter;
}
function aen(e, s, rs) {
  if (isP(rs[0]) || (s.nob || 0) > T) return;
  var rr = e.getComponent("minecraft:rideable");
  if (!rr) return;
  var bb = e.getAABB(),
    n = rs.length,
    mx = s.d.passengers.length - 1;
  if (n >= mx) return;
  var near = e.dimension.getEntities({
    location: e.location,
    maxDistance: Math.max(s.d.size[0], s.d.size[1]) + 2,
  });
  for (var o of near) {
    if (n >= mx) break;
    if (
      o.id == e.id ||
      o.typeId.startsWith("ia:") ||
      o.typeId == "minecraft:item"
    )
      continue;
    if (o.getComponent("minecraft:riding")) continue;
    if (!o.getComponent("minecraft:health")) continue;
    if (!cen(o.typeId)) continue;
    var ob = o.getAABB();
    if (ob.extent.x * 2 >= s.d.size[0]) continue;
    if (
      Math.abs(ob.center.x - bb.center.x) <= ob.extent.x + bb.extent.x + 0.2 &&
      Math.abs(ob.center.y - bb.center.y) <= ob.extent.y + bb.extent.y - 0.01 &&
      Math.abs(ob.center.z - bb.center.z) <= ob.extent.z + bb.extent.z + 0.2
    ) {
      if (rr.addRider(o)) n++;
    }
  }
}
function q8(a) {
  return (Math.floor((a * 256) / 360) * 360) / 256;
}
function abx(e, s) {
  var R = mm(mm(mY(rd(-q8(s.yaw))), mX(rd(q8(s.pit)))), mZ(rd(q8(s.rol)))),
    l = e.location,
    o = [];
  for (var b of s.d.boxes) {
    var c = mv(R, v3(b.x, b.y, b.z));
    o.push({ c: ad(c, l), w: b.width, h: b.height });
  }
  return o;
}
function rep(e, s, p) {
  var c = gc(),
    x = p.getComponent("minecraft:player.exhaustion");
  if (c.repairMaterials && p.getGameMode() != GameMode.Creative) {
    var pc = p.getComponent("minecraft:inventory").container,
      ni = -1,
      pl = -1;
    for (var i = 0; i < pc.size; i++) {
      var y = pc.getItem(i);
      if (!y) continue;
      if (ni < 0 && y.typeId == "minecraft:iron_nugget") ni = i;
      if (pl < 0 && /_planks$/.test(y.typeId)) pl = i;
    }
    if (ni < 0 || pl < 0) {
      say(p, { translate: "ia.repair.need" });
      return;
    }
    tk1(pc, ni);
    tk1(pc, pl);
  }
  if (x)
    x.setCurrentValue(
      Math.min(x.effectiveMax, x.currentValue + c.repairExhaustion),
    );
  s.hp = Math.min(1, s.hp + c.repairSpeed);
  e.setDynamicProperty("ia:hp", s.hp);
  var co = s.hp < 0.33 ? "§c" : s.hp < 0.66 ? "§e" : "§a";
  say(p, {
    rawtext: [
      { text: co },
      {
        translate: "immersive_aircraft.repair",
        with: [String(Math.floor(s.hp * 100))],
      },
    ],
  });
  e.dimension.playSound("ia.repair", e.location, {
    volume: 1,
    pitch: 0.7 + Math.random() * 0.2,
  });
  for (var b of abx(e, s))
    for (var i = 0; i < 5; i++)
      spt(
        e.dimension,
        "ia:repair",
        v3(
          b.c.x + b.w * (Math.random() - 0.5) * 1.5,
          b.c.y + b.h * (Math.random() - 0.5) * 1.5,
          b.c.z + b.w * (Math.random() - 0.5) * 1.5,
        ),
      );
}

function hrt(e, s, a, src) {
  if (!e.isValid || s.hp <= 0) return;
  var c = gc(),
    cs = src.cause + "";
  if (FIR.indexOf(cs) >= 0) {
    a *= 1 - cl(PA(s, "fireResistance"), 0, 1);
    if (a <= 0) return;
  }
  if (cs == "fire" || cs == "campfire" || cs == "soulCampfire") {
    if (s.fc > 0) return;
    s.fc = 10;
  }
  var at = src.damagingEntity,
    pj = src.damagingProjectile;
  if (pj || /xplosion|projectile|fireworks/.test(cs)) s.sh = T;
  if (isP(at) && !pj && at.getGameMode() == GameMode.Creative) {
    din(e, s);
    rmv(e, s);
    return;
  }
  if (
    isP(at) &&
    !rdr(e).some(function (x) {
      return x.id == at.id;
    })
  ) {
    s.la = at.id;
    s.lan = at.name;
    s.lat = T;
  }
  if (a > 0 && isP(at) && !rdr(e).length && !pj) a = Math.max(5, a);
  s.hd = -s.hd;
  s.ht = 10;
  s.dw = s.dw + (Math.sqrt(a) * 5) / (1 + s.dw * 0.05);
  apd(e, s, a / P(s, "durability") / c.damagePerHealthPoint, !(isP(at) && !pj));
}
function apd(e, s, a, fo) {
  if (!e.isValid || s.hp <= 0) return;
  var c = gc(),
    h = s.hp - a,
    pi = rdr(e)[0];
  if (h < 1e-6) h = 0;
  if (s.cp && !e.isOnGround && !e.isInWater) return;
  if (h <= 0 && hs2(s, "canopy") && !e.isOnGround && !e.isInWater && agl(e, 6) > 4) return cpo(e, s);
  if (
    h <= 0 &&
    s.dv != 2 &&
    s.sh == T &&
    c.nosedives &&
    !e.isOnGround &&
    !e.isInWater &&
    -h < 0.5 &&
    Math.random() >= 0.3
  ) {
    dwn(e, s, pi);
    return;
  }
  if (h <= 0) {
    s.hp = 0;
    skd(e, s, pi);
    if (isP(pi)) sco("ia_crashes", pi, 1);
    var l = e.location,
      dm = e.dimension;
    if ((fo && s.d.explode && c.enableCrashExplosion) || s.fx) {
      cex(dm, l, s.fx ? Math.max(c.crashExplosionRadius, 3.5) : c.crashExplosionRadius, {
        causesFire: !!c.enableCrashFire,
        breaksBlocks:
          !!c.enableCrashBlockDestruction && w.gameRules.mobGriefing,
      });
      wfr(dm, l, 5);
    }
    if (fo || s.fx) wrk(e, s, !!s.fx);
    if (w.gameRules.doEntityDrops && c.enableDropsForNonPlayer) {
      din(e, s);
      dro(e, s);
    }
    rmv(e, s);
  } else {
    s.hp = h;
    e.setDynamicProperty("ia:hp", h);
    if (isP(pi)) sco("ia_damage", pi, Math.floor(a * 20 + 0.5));
  }
}
function ndv(e, s, c, rs, pi, og, iw) {
  var l = e.location;
  if (s.dv) {
    s.dvt = (s.dvt || 0) + 1;
    var dy = s.pl && s.lm ? l.y - s.pl.y : 0,
      stp2 = s.lm && s.lm.y < -0.5 && dy > s.lm.y * 0.5;
    if (s.dvt > 3 && (og || iw || stp2)) {
      if (s.dv == 2 || s.dvy - l.y > 4 || (s.lm && s.lm.y < -0.6)) return cra(e, s);
      s.dv = 0;
      s.dpt = undefined;
      return;
    }
    if (s.dvt > 400) return cra(e, s);
    if (s.dv == 1 && ((s.dvs ? s.tg > 0.05 || s.ap : ut(e, s) > 0) || s.wf || !c.nosedives)) {
      s.dv = 0;
      s.dvs = false;
      s.dpt = undefined;
      return;
    }
    brn(e, s);
    return;
  }
  if (c.nosedives && (s.oof || (s.stl > 20 && (s.agl || 99) > 6)) && !s.wf && !og && !iw && s.d.cls == "airplane") {
    s.dv = 1;
    s.dvs = !s.oof;
    s.dvt = 0;
    s.dvy = l.y;
    s.dpt = undefined;
    if (isP(pi)) say(pi, { rawtext: [{ text: "§c§l" }, { translate: s.dvs ? "ia.hud.stall" : "ia.hud.dive" }] });
  }
}
function dwn(e, s, pi) {
  s.dv = 2;
  s.dvs = false;
  s.dvt = 0;
  s.dvy = e.location.y;
  s.dpt = undefined;
  s.hp = 0.001;
  e.setDynamicProperty("ia:hp", s.hp);
  skd(e, s, pi);
  s.lat = 0;
  stg(e, s, 0);
  try {
    e.setOnFire(60, true);
  } catch (x) { }
  var l = e.location,
    gr = null;
  try {
    gr = e.dimension.getBlockFromRay(l, v3(0, -1, 0), { maxDistance: 40, includeLiquidBlocks: true });
  } catch (x) { }
  s.bku = (!gr || l.y - gr.block.location.y > 14) && Math.random() * 100 < cl(+gc().breakupChance || 0, 0, 100) ? 12 + Math.floor(Math.random() * 28) : 0;
  spt(e.dimension, "minecraft:large_explosion", l);
  e.dimension.playSound("random.explode", l, { volume: 2, pitch: 1.3 });
  for (var r of rdr(e)) if (isP(r)) say(r, { rawtext: [{ text: "§c§l" }, { translate: "ia.hud.shotdown" }] });
}
function rnt(e, s) {
  var v = sv(s),
    sp = ln(v);
  if (sp < 0.05) return;
  var I = cl((sp - 0.45) / 1.6, 0, 1),
    dm = e.dimension,
    l = e.location,
    sz = s.d.size[0] * 0.45,
    n = 1 + Math.floor(I * 5),
    fx = v.x / sp,
    fz = v.z / sp,
    m = new MolangVariableMap();
  m.setVector3("variable.dir", v3(-fx, -v.y / sp, -fz));
  m.setFloat("variable.heat", I);
  for (var i = 0; i < n; i++) {
    var a = Math.random() * 6.283,
      r = Math.sqrt(Math.random()) * sz;
    spt(dm, "ia:reentry", v3(l.x + Math.cos(a) * r + fx * sz * 0.6, l.y + 0.1 + Math.random() * 0.3, l.z + Math.sin(a) * r + fz * sz * 0.6), m);
  }
  if (I > 0.3 && s.dvt % 3 == 0) spt(dm, "minecraft:lava_particle", v3(l.x + (Math.random() - 0.5) * sz, l.y + 0.2, l.z + (Math.random() - 0.5) * sz));
  if (s.dvt % 10 == 0) dm.playSound("fire.fire", l, { volume: 1 + I * 2, pitch: 0.6 + I * 0.3 });
}
function bkp(e, s) {
  var dm = e.dimension,
    l = e.location,
    v = sv(s),
    k = e.typeId.slice(3),
    c = gc(),
    rs = rdr(e);
  s.bku = 0;
  s.hp = 0;
  spt(dm, "minecraft:huge_explosion_emitter", l);
  dm.playSound("random.explode", l, { volume: 4, pitch: 0.8 });
  dm.playSound("random.anvil_land", l, { volume: 2, pitch: 0.5 });
  smk(dm, l, 140, 2);
  for (var r of rs) if (isP(r)) say(r, { rawtext: [{ text: "§c§l" }, { translate: "ia.hud.breakup" }] });
  if (isP(rs[0])) sco("ia_crashes", rs[0], 1);
  for (var j of WKP[k] || []) {
    var b = Math.random() * 6.283,
      sb = 0.15 + Math.random() * 0.3;
    wkp(e, s, v3(l.x + Math.cos(b) * 1.2, l.y + 0.5 + Math.random(), l.z + Math.sin(b) * 1.2), v3(v.x * 0.85 + Math.cos(b) * sb, v.y * 0.6 + 0.1 + Math.random() * 0.25, v.z * 0.85 + Math.sin(b) * sb), j, 1.5);
  }
  for (var i = 0; i < 5; i++) {
    var a = Math.random() * 6.283,
      q = 0.2 + Math.random() * 0.4;
    dbs(dm, v3(l.x, l.y + 1, l.z), v3(Math.cos(a) * q + v.x * 0.6, 0.2 + Math.random() * 0.4, Math.sin(a) * q + v.z * 0.6), i, 0);
  }
  if (w.gameRules.doEntityDrops && c.enableDropsForNonPlayer) {
    din(e, s);
    dro(e, s);
  }
  rmv(e, s);
}
function dvp(e, s) {
  if (s.dvs) {
    s.dpt = Math.min(70, (s.dpt === undefined ? s.pit : s.dpt) + 3);
    s.pit = s.dpt;
    s.vx *= 0.97;
    s.vz *= 0.97;
    s.vy = Math.max(s.vy - 0.05, -1.4);
    return;
  }
  if (s.d.cls == "airplane") {
    s.dpt = Math.min(88, (s.dpt === undefined ? s.pit : s.dpt) + ((s.dpt === undefined ? s.pit : s.dpt) < 55 ? 6 : 2));
    s.pit = s.dpt;
  }
  s.vx *= 0.92;
  s.vz *= 0.92;
  s.vy = Math.max(s.vy - (s.dv == 2 ? 0.09 : 0.11), -3.6);
  if (s.dv == 2) s.tg = 0;
}
function brn(e, s) {
  var dm = e.dimension,
    l = e.location,
    sz = s.d.size[0] * 0.6,
    n = s.dv == 2 ? 1 + Math.min(6, Math.floor(s.dvt / 12)) : 0;
  if (s.dv == 2) {
    rnt(e, s);
    if (s.bku && s.dvt >= s.bku) return bkp(e, s);
  }
  for (var i = 0; i < n; i++)
    spt(dm, "minecraft:basic_flame_particle", v3(l.x + (Math.random() - 0.5) * sz, l.y + 0.3 + Math.random() * s.d.size[1], l.z + (Math.random() - 0.5) * sz));
  if (s.dvt % (s.dv == 2 ? 2 : 4) == 0) spt(dm, "minecraft:campfire_tall_smoke_particle", v3(l.x, l.y + s.d.size[1], l.z));
  if (s.dv == 2 && s.dvt % 20 == 0) {
    spt(dm, "minecraft:large_explosion", l);
    dm.playSound("random.explode", l, { volume: 1, pitch: 1.6 });
    var v = sv(s);
    dbs(dm, v3(l.x, l.y + 0.5, l.z), v3(v.x * 0.5 + (Math.random() - 0.5) * 0.6, -0.2, v.z * 0.5 + (Math.random() - 0.5) * 0.6), Math.floor(s.dvt / 20), 1.4);
    var j = WKS[e.typeId.slice(3)];
    if (s.dvt == 40 && j !== undefined) wkp(e, s, v3(l.x, l.y + 1, l.z), v3(v.x * 0.3 + (Math.random() - 0.5) * 0.5, 0.1, v.z * 0.3 + (Math.random() - 0.5) * 0.5), j);
  }
}
function cra(e, s) {
  s.fx = true;
  s.dv = 0;
  s.dpt = undefined;
  s.lat = 0;
  if (s.hp <= 0) s.hp = 0.001;
  apd(e, s, 1e9, true);
}
function wrk(e, s, big) {
  var dm = e.dimension,
    l = e.location,
    v = sv(s);
  spt(dm, big ? "minecraft:huge_explosion_emitter" : "minecraft:large_explosion", l);
  smk(dm, l, big ? 300 : 160, big ? 3 : 2);
  dm.playSound("random.explode", l, { volume: big ? 4 : 2, pitch: 0.6 });
  for (var i = 0; i < (big ? 4 : 2); i++) {
    var a = Math.random() * Math.PI * 2,
      sp = 0.25 + Math.random() * 0.35;
    dbs(dm, v3(l.x, l.y + 1, l.z), v3(Math.cos(a) * sp + v.x * 0.3, 0.35 + Math.random() * 0.4, Math.sin(a) * sp + v.z * 0.3), i, i < 2 ? 1 : 0);
  }
  var ps = WKP[e.typeId.slice(3)] || [],
    f = e.isOnGround || e.isInWater ? 0.6 : 1.4;
  for (var j of ps) {
    var b = Math.random() * Math.PI * 2,
      sb = (0.12 + Math.random() * 0.2) * f;
    wkp(e, s, v3(l.x + Math.cos(b) * 1.5, l.y + 0.6, l.z + Math.sin(b) * 1.5), v3(Math.cos(b) * sb + v.x * 0.3, 0.25 + Math.random() * 0.3 * f, Math.sin(b) * sb + v.z * 0.3), j);
  }
}
function smk(dm, l, t, n) {
  if (SPL.length >= 12) SPL.shift();
  SPL.push({ dm: dm, x: l.x, y: l.y, z: l.z, t: t, n: n });
}
var WKA = ["biplane", "gyrodyne", "quadrocopter", "bamboo_hopper", "airship", "cargo_airship", "warship"];
var WKP = { biplane: [0, 1, 2], gyrodyne: [3, 4], quadrocopter: [5, 6, 7], bamboo_hopper: [8, 9, 10], airship: [11, 12, 13, 14], cargo_airship: [15, 16, 17, 18], warship: [19, 20, 21] };
var WKS = { biplane: 2, gyrodyne: 3, quadrocopter: 7, bamboo_hopper: 10, airship: 11, cargo_airship: 15, warship: 21 };
function wkp(e, s, l, v, j, cr) {
  var k = e.typeId.slice(3);
  s.wsh = s.wsh || [];
  if (s.wsh.indexOf(j) >= 0) return;
  s.wsh.push(j);
  dbs(e.dimension, l, v, 0, cr || 0, [j, WKA.indexOf(k)]);
}
function dbs(dm, l, v, k, cr, pk) {
  while (DB.length >= 60) {
    var od = DB.shift();
    try {
      if (od.e.isValid) od.e.remove();
    } catch (x) { }
  }
  var x;
  try {
    x = dm.spawnEntity(pk ? "ia:wreck" : "ia:debris", l);
  } catch (z) {
    return;
  }
  try {
    if (pk) {
      x.setProperty("ia:wk", pk[0]);
      x.setProperty("ia:wt", pk[1]);
      x.setProperty("ia:wr", Math.floor(Math.random() * 8));
    } else x.setProperty("ia:dk", ((k % 4) + 4) % 4);
    x.setRotation({ x: 0, y: Math.random() * 360 });
    x.applyImpulse(v);
  } catch (z) { }
  DB.push({ e: x, t: 0, ld: false, cr: cr });
}
var WF = [];
var FLM = /leaves|(oak|spruce|birch|jungle|acacia|cherry|mangrove|bamboo|poplar)_|:fence_gate$|_wool$|bookshelf|hay_block|bamboo$|vine$|grass$|fern$|deadbush$|leaf_litter$|petals$|wildflowers$|:(.*bush|dandelion|poppy|blue_orchid|allium|azure_bluet|.*_tulip|oxeye_daisy|cornflower|lily_of_the_valley|sunflower|lilac|peony|azalea|dried_kelp_block)$/;
var FLN = /petrified|muddy|door|button|pressure_plate|sign|boat|crimson|warped|weeping|twisting|sea|nether|shelf_|_shelf$|chiseled/;
var FPL = /grass$|fern$|bush$|vine$|litter$|petals$|wildflowers$|dandelion|poppy|orchid|allium|bluet|tulip|daisy|cornflower|lily|sunflower|lilac|peony|sapling|propagule/;
var WNB = [];
for (var wx = -1; wx < 2; wx++) for (var wy = -1; wy < 2; wy++) for (var wz = -1; wz < 2; wz++) if (wx || wy || wz) WNB.push([wx, wy, wz]);
function flb(b) {
  return !!b && !b.isWaterlogged && FLM.test(b.typeId) && !FLN.test(b.typeId);
}
function wfo(c) {
  return !!c.enableCrashFire && w.gameRules.mobGriefing && w.gameRules.doFireTick !== false ? cl(+c.wildfireRadius || 0, 0, 64) : 0;
}
function wfr(dm, l, n) {
  var r = wfo(gc());
  if (!r) return;
  l = v3(Math.floor(l.x), Math.floor(l.y), Math.floor(l.z));
  var f = WF.find(function (x) {
    return x.dm.id == dm.id && Math.abs(x.o.x - l.x) < r * 0.7 && Math.abs(x.o.z - l.z) < r * 0.7;
  });
  if (!f) {
    if (WF.length >= 4) return;
    f = { dm: dm, o: l, r: r, t: T, n: 0, s: new Set(), q: new Map(), a: [], c: 0 };
    WF.push(f);
  }
  for (var x = -n; x <= n; x++)
    for (var z = -n; z <= n; z++)
      if (x * x + z * z <= n * n + 1) f.a.push([l.x + x, l.y, l.z + z, 1]);
}
function wfq(f, x, y, z, k, d) {
  var t = T + d,
    a = f.q.get(t);
  if (!a) f.q.set(t, (a = []));
  a.push([x, y, z, k]);
  f.c++;
}
function wfi(f, x, y, z) {
  var dx = x - f.o.x,
    dz = z - f.o.z,
    k = x + "," + y + "," + z;
  if (dx * dx + dz * dz > f.r * f.r || Math.abs(y - f.o.y) > 48 || f.s.has(k)) return false;
  var b = gbl(f.dm, v3(x, y, z));
  if (!flb(b)) return false;
  f.s.add(k);
  if (!FPL.test(b.typeId) && Math.random() < 0.45) {
    var o = WNB[Math.floor(Math.random() * 26)],
      u = gbl(f.dm, v3(x + o[0], y + o[1], z + o[2]));
    if (u && u.isAir) u.setType("minecraft:fire");
  }
  wfq(f, x, y, z, 0, 12 + Math.floor(Math.random() * 30));
  return true;
}
function wfd(f, x, y, z, h) {
  for (var j = 0; j < h; j++) {
    var b = gbl(f.dm, v3(x, y - j, z));
    if (!b) return;
    if (b.isAir || b.typeId == "minecraft:fire") continue;
    if (wfi(f, x, y - j, z) || flb(b)) return;
    if (!b.isLiquid && j && h < 13) {
      var u = gbl(f.dm, v3(x, y - j + 1, z));
      if (u && u.isAir && Math.random() < 0.6) u.setType("minecraft:fire");
    }
    return;
  }
}
function wfb(f, a, rn) {
  var x = a[0],
    y = a[1],
    z = a[2];
  if (a[3]) return wfd(f, x, y + 8, z, 12);
  var b = gbl(f.dm, v3(x, y, z));
  if (!flb(b)) return;
  var nb = [];
  for (var o of WNB) {
    var g = gbl(f.dm, v3(x + o[0], y + o[1], z + o[2]));
    if (!g) continue;
    if (g.typeId.indexOf("water") >= 0) return;
    if (flb(g)) nb.push(o);
  }
  var pl = FPL.test(b.typeId);
  for (var m of nb) if (Math.random() < (rn ? 0.12 : 0.8)) wfi(f, x + m[0], y + m[1], z + m[2]);
  if (!rn && Math.random() < (pl ? 0.5 : 0.1)) {
    var an = Math.random() * 6.283,
      ds = 2 + Math.random() * (pl ? 3 : 6);
    wfd(f, Math.floor(x + Math.cos(an) * ds), y + 3, Math.floor(z + Math.sin(an) * ds), 16);
  }
  if (pl || /leaves/.test(b.typeId) || Math.random() < 0.75) b.setType(pl || Math.random() < 0.2 ? "minecraft:fire" : "minecraft:air");
  f.n++;
  if (Math.random() < 0.12) spt(f.dm, "minecraft:campfire_tall_smoke_particle", v3(x + 0.5, y + 1, z + 0.5));
  if (Math.random() < 0.06) spt(f.dm, "minecraft:lava_particle", v3(x + 0.5, y + 1, z + 0.5));
  if (T - (f.sd || 0) > 12) {
    f.sd = T;
    f.dm.playSound("fire.fire", v3(x, y, z), { volume: 3, pitch: 0.7 });
  }
}
function twf() {
  if (!WF.length) return;
  var st = Date.now(),
    r = wfo(gc());
  for (var i = WF.length - 1; i >= 0; i--) {
    var f = WF[i],
      h = f.q.get(T);
    if (h) {
      f.q.delete(T);
      f.c -= h.length;
      for (var a of h) f.a.push(a);
    }
    if (!r || (!f.a.length && !f.c) || T - f.t > 3600 || f.n > 12000) {
      WF.splice(i, 1);
      continue;
    }
    var x = WX[f.dm.id],
      rn = !!x && x != WeatherType.Clear;
    for (var j = 0; j < 10 && f.a.length && Date.now() - st < 4; j++) {
      var k = Math.floor(Math.random() * f.a.length),
        c = f.a[k];
      f.a[k] = f.a[f.a.length - 1];
      f.a.pop();
      try {
        wfb(f, c, rn);
      } catch (z) { }
    }
  }
}
function tdb() {
  for (var i = DB.length - 1; i >= 0; i--) {
    var b = DB[i],
      x = b.e;
    if (!x.isValid) {
      DB.splice(i, 1);
      continue;
    }
    b.t++;
    var l = x.location,
      dm = x.dimension;
    if (!b.ld) {
      if (b.t % 2 == 0) {
        spt(dm, "minecraft:basic_flame_particle", l);
        spt(dm, x.typeId == "ia:wreck" ? "minecraft:campfire_tall_smoke_particle" : "minecraft:campfire_smoke_particle", l);
      }
      if (b.t > 3 && (x.isOnGround || x.isInWater)) {
        b.ld = true;
        var c = gc();
        if (b.cr) {
          cex(dm, l, b.cr, { breaksBlocks: !!c.enableCrashBlockDestruction && w.gameRules.mobGriefing, causesFire: !!c.enableCrashFire && x.typeId == "ia:wreck" });
        }
        if (x.typeId == "ia:wreck") {
          wfr(dm, l, 2);
          dm.playSound("random.anvil_land", l, { volume: 1.2, pitch: 0.55 + Math.random() * 0.3 });
          for (var k2 = 0; k2 < 6; k2++) spt(dm, "minecraft:lava_particle", v3(l.x + (Math.random() - 0.5) * 2, l.y + 0.3, l.z + (Math.random() - 0.5) * 2));
        }
        spt(dm, "minecraft:large_explosion", l);
        smk(dm, l, 80, 1);
        try {
          x.clearVelocity();
        } catch (z) { }
      } else if (b.t > 400) {
        x.remove();
        DB.splice(i, 1);
        continue;
      }
    } else if (b.t % 8 == 0 && b.t < 600) spt(dm, "minecraft:campfire_smoke_particle", l);
    if (b.t > 2400) {
      x.remove();
      DB.splice(i, 1);
    }
  }
  for (var j = SPL.length - 1; j >= 0; j--) {
    var m = SPL[j];
    if (--m.t < 0) {
      SPL.splice(j, 1);
      continue;
    }
    if (m.t % 2) continue;
    for (var k = 0; k < m.n; k++)
      spt(m.dm, "minecraft:campfire_tall_smoke_particle", v3(m.x + (Math.random() - 0.5) * 3, m.y + Math.random(), m.z + (Math.random() - 0.5) * 3));
  }
}
function skd(e, s, pi) {
  if (s.kd || !s.lat || T - s.lat > 100 || (pi && pi.id == s.la)) return;
  var o = own(e);
  if (!isP(pi) && (!o || o == s.la)) return;
  s.kd = true;
  var at = w.getEntity(s.la),
    an = { translate: "entity." + e.typeId + ".name" },
    m = isP(pi)
      ? { rawtext: [{ text: "§c» §r" }, { translate: "ia.battle.shot_down", with: { rawtext: [{ text: s.lan }, { text: pi.name }, an] } }] }
      : { rawtext: [{ text: "§c» §r" }, { translate: "ia.battle.shot_down_empty", with: { rawtext: [{ text: s.lan }, an] } }] };
  if (isP(at)) sco("ia_kills", at, 1);
  for (var p of w.getAllPlayers())
    try {
      p.sendMessage(m);
    } catch (x) { }
}
function cxp(p, cs) {
  if (cs != EDC.blockExplosion && cs != EDC.entityExplosion) return false;
  var q = pst(p),
    r = rdo(p),
    id = isA(r) ? r.id : T - (q.lrt || -99) < 40 ? q.lra : null;
  return !!id && xqn(id, p.location, 3);
}
function cxa(e) {
  return xqn(e.id, e.location, 4);
}
function xqn(id, l, m) {
  for (var x of XQ)
    if (x.ve == id && T - x.t <= 2 && Math.hypot(l.x - x.x, l.y - x.y, l.z - x.z) <= x.r * 2 + m) return true;
  return false;
}
function xqa(ve, l, r) {
  if (!ve) return;
  XQ.push({ ve: ve, t: T, x: l.x, y: l.y, z: l.z, r: r });
  if (XQ.length > 64) XQ.shift();
}
var HS = {
  biplane: [2.8, 0.6],
  gyrodyne: [2.2, 0.8],
  airship: [2.4, 2.0],
  cargo_airship: [2.8, 2.2],
  warship: [4.5, 3.25],
  quadrocopter: [1.3, 0.4],
  bamboo_hopper: [3.5, 1.0],
};
function ahc(e, s) {
  var h = HS[s.k] || [2, 0.5],
    l = e.location;
  return { e: e, d: e.dimension.id, c: v3(l.x, l.y + h[1], l.z), r: h[0] };
}
function pvx(x, ow) {
  if (gc().allowPvp) return false;
  if (isP(x)) return true;
  if (isA(x)) {
    if (rdr(x).some(isP)) return true;
    var o = own(x);
    if (o && o != ow) return true;
  }
  return false;
}
function ahs(dm, p, n, L2, ve, ow) {
  var b = null;
  for (var a of AL) {
    if (a.d != dm || a.e.id == ve || !a.e.isValid || pvx(a.e, ow)) continue;
    var cx = a.c.x - p.x,
      cy = a.c.y - p.y,
      cz = a.c.z - p.z,
      t = cl(cx * n.x + cy * n.y + cz * n.z, 0, L2),
      dx = cx - n.x * t,
      dy = cy - n.y * t,
      dz = cz - n.z * t;
    if (dx * dx + dy * dy + dz * dz < a.r * a.r && (!b || t < b.d)) b = { e: a.e, d: t };
  }
  return b;
}
function hmk(p, x) {
  if (!isP(p) || !(isP(x) || isA(x))) return;
  var q = pst(p);
  if (q.hm == T) return;
  q.hm = T;
  try {
    p.playSound("random.orb", { pitch: 1.8, volume: 0.45 });
  } catch (z) { }
}
function tgc(t) {
  var l = t.location;
  return isA(t) ? v3(l.x, l.y + (HS[t.typeId.slice(3)] || [2, 0.5])[1], l.z) : v3(l.x, l.y + 0.9, l.z);
}
function tvl(t) {
  if (isA(t)) return sv(gs(t));
  try {
    return t.getVelocity();
  } catch (x) {
    return v3(0, 0, 0);
  }
}
function vdr(p, e, spd) {
  var d = p.getViewDirection(),
    lq = pst(p).lk,
    t = lq ? w.getEntity(lq) : undefined;
  if (!t || !t.isValid || t.dimension.id != p.dimension.id) return d;
  var h = p.getHeadLocation(),
    c = tgc(t),
    rv = ad(tvl(t), sc(e ? sv(gs(e)) : v3(0, 0, 0), -1)),
    to = ad(c, sc(h, -1)),
    dd = ln(to);
  if (dd < 1 || dd > 160 || dt(nm(to), d) < 0.94) return d;
  var tt = dd / Math.max(0.5, spd);
  for (var i = 0; i < 2; i++) tt = ln(ad(ad(c, sc(rv, tt)), sc(h, -1))) / Math.max(0.5, spd);
  return nm(ad(ad(c, sc(rv, tt)), sc(h, -1)));
}
function aft(o, t, h, d, l0, fw) {
  var c = tgc(t),
    r = isA(t) ? (HS[t.typeId.slice(3)] || [2])[0] : 0.7,
    dx = c.x - h.x,
    dy = c.y - h.y,
    dz = c.z - h.z,
    dd = Math.sqrt(dx * dx + dy * dy + dz * dz),
    fx = c.x - l0.x,
    fy = c.y - l0.y,
    fz = c.z - l0.z,
    fd = Math.sqrt(fx * fx + fy * fy + fz * fz);
  if (dd > 2 && dd < 150 && (dx * d.x + dy * d.y + dz * d.z) / dd > Math.cos(Math.max(Math.asin(Math.min(1, r / dd)), 0.14))) o.v = true;
  if (fd > 3 && fd < 150 && (fx * fw.x + fy * fw.y + fz * fw.z) / fd > Math.cos(Math.max(Math.asin(Math.min(1, r / fd)), 0.1))) o.f = true;
}
function tla(e, s, p, q) {
  var h = p.getHeadLocation(),
    d = p.getViewDirection(),
    b = null,
    bd = 1e9,
    cur = q.lk ? w.getEntity(q.lk) : undefined;
  try {
    for (var x of p.getEntitiesFromViewDirection({ maxDistance: 120 }))
      if (tok(x.entity, e, p)) {
        b = x.entity;
        bd = x.distance;
        break;
      }
  } catch (z) { }
  var ah = ahs(p.dimension.id, h, d, 120, e.id, p.id);
  if (ah && ah.d < bd && tok(ah.e, e, p)) b = ah.e;
  if (cur && (!cur.isValid || cur.dimension.id != p.dimension.id || !tok(cur, e, p) || ln(ad(tgc(cur), sc(h, -1))) > 160)) cur = null;
  if (cur) {
    if (dt(nm(ad(tgc(cur), sc(h, -1))), d) > 0.6) q.lks = T;
    if (T - q.lks > 100) cur = null;
  }
  if (!cur && q.lk) {
    q.lk = null;
    try {
      p.playSound("note.bass", { pitch: 0.8, volume: 0.6 });
    } catch (z) { }
  }
  if (b && (!cur || b.id != cur.id)) {
    if (q.lkc == b.id) q.lkt += 2;
    else {
      q.lkc = b.id;
      q.lkt = 2;
    }
    if (q.lkt >= 16) {
      q.lk = b.id;
      q.lks = T;
      q.lkc = null;
      q.lkt = 0;
      try {
        p.playSound("note.pling", { pitch: 1.6, volume: 0.8 });
      } catch (z) { }
    }
  } else {
    q.lkc = null;
    q.lkt = 0;
  }
}
function tlh(p) {
  var q = pst(p),
    t = q.lk ? w.getEntity(q.lk) : undefined;
  if (t && t.isValid) {
    var dd = Math.round(ln(ad(t.location, sc(p.location, -1)))),
      nx = t.nameTag
        ? { text: t.nameTag }
        : isP(t)
          ? { text: t.name }
          : { translate: "entity." + (t.typeId.indexOf("minecraft:") == 0 ? t.typeId.slice(10) : t.typeId) + ".name" },
      ex = "";
    if (isA(t)) {
      var pp = rdr(t)[0];
      ex = " §f" + Math.round(gs(t).hp * 100) + "%" + (isP(pp) ? " §7(" + pp.name + ")" : "");
    }
    return { rawtext: [{ text: "§c[+] " }, { translate: "ia.lock.target" }, { text: ": §f" }, nx, { text: " §7" + dd + "m" + ex }] };
  }
  if (q.lkc && q.lkt > 0) {
    var n = Math.min(8, Math.round(q.lkt / 2));
    return { rawtext: [{ text: "§e[" + "|".repeat(n) + "§8" + "|".repeat(8 - n) + "§e] " }, { translate: "ia.lock.locking" }] };
  }
  return null;
}
function bcp() {
  while (BU.length >= 160) {
    var ob = BU.shift();
    try {
      if (ob.e.isValid) ob.e.remove();
    } catch (x) { }
  }
}
function col(e, s, dmg, pi) {
  var c = gc();
  if (!c.collisionDamage) return;
  var ap = dmg * c.collisionDamageMultiplier;
  if (s.wf) {
    s.ht = 10;
    s.hp = Math.max(
      0.02,
      s.hp - ap / P(s, "durability") / c.damagePerHealthPoint,
    );
    e.setDynamicProperty("ia:hp", s.hp);
    return;
  }
  hrt(e, s, ap, { cause: "flyIntoWall" });
  if (!e.isValid && isP(pi) && pi.isValid) {
    var cd = ap * c.crashDamage,
      hc = pi.getComponent("minecraft:health");
    if (c.preventKillThroughCrash && hc) cd = Math.min(cd, hc.currentValue - 1);
    if (cd > 0) pi.applyDamage(cd, { cause: EDC.flyIntoWall });
  }
}
function din(e, s) {
  var c = gc(),
    cn = inv(e),
    dm = e.dimension,
    l = e.location,
    cg = s.d.slots.inventory || [];
  if (cn)
    for (var i = 0; i < cn.size; i++) {
      var it = cn.getItem(i);
      if (!it || ukey(it)) continue;
      var ic = cg.indexOf(i) >= 0;
      if ((ic && c.dropInventory) || (!ic && c.dropUpgrades)) {
        dm.spawnItem(it, l);
        cn.setItem(i);
      }
    }
  var h = hcn(e, s);
  if (h && c.dropInventory)
    for (var j = 0; j < h.size; j++) {
      var y = h.getItem(j);
      if (y) {
        dm.spawnItem(y, l);
        h.setItem(j);
      }
    }
}
function dro(e, s) {
  if (!gc().dropAircraft) return;
  stz(e, s, mki(e, s));
}
function mki(e, s) {
  var it = new IS(aii(s.k), 1);
  var nm = e.getDynamicProperty("ia:name");
  if (typeof nm == "string" && nm) it.nameTag = nm;
  if (s.dye >= 0) {
    var dy = it.getComponent("minecraft:dyeable");
    if (dy)
      dy.color = {
        red: ((s.dye >> 16) & 255) / 255,
        green: ((s.dye >> 8) & 255) / 255,
        blue: (s.dye & 255) / 255,
      };
  }
  return it;
}
function stz(e, s, it) {
  var cn = inv(e),
    h = hcn(e, s),
    dm = e.dimension,
    l = s.dl || e.location,
    n = 0,
    fi = [];
  if (h && s.bank) bks(e, s);
  if (cn)
    for (var i = 0; i < cn.size; i++) {
      var y0 = cn.getItem(i);
      if (y0 && !ukey(y0)) fi.push([cn, i, i]);
    }
  if (h)
    for (var j = 0; j < h.size && cn.size + j < 128; j++)
      if (h.getItem(j)) fi.push([h, j, cn.size + j]);
  if (!fi.length) {
    lor(it, 0);
    dm.spawnItem(it, l);
    return;
  }
  var hr = dm.heightRange,
    bp = v3(Math.floor(l.x), hr.max - 1, Math.floor(l.z)),
    st = dm.spawnEntity("ia:stash", v3(bp.x + 0.5, bp.y + 0.5, bp.z + 0.5)),
    s2 = inv(st);
  for (var f of fi) {
    f[0].moveItem(f[1], f[2], s2);
    n++;
  }
  var id =
    "ia:stash_" +
    Date.now().toString(36) +
    Math.floor(Math.random() * 1e9).toString(36);
  it.setDynamicProperty("ia:st", id);
  it.setDynamicProperty("ia:n", n);
  it.setDynamicProperty("ia:bk", 0);
  it.setDynamicProperty("ia:sv", 2);
  lor(it, n);
  dm.spawnItem(it, l);
  sy.runTimeout(function () {
    try {
      w.structureManager.createFromWorld(id, dm, bp, bp, {
        includeBlocks: false,
        includeEntities: true,
        saveMode: StructureSaveMode.World,
      });
    } catch (x) {
      var c3 = inv(st);
      for (var k = 0; k < c3.size; k++) {
        var y = c3.getItem(k);
        if (y) dm.spawnItem(y, l);
      }
    }
    st.remove();
  }, 2);
}
function ust(e, s, it) {
  var id = it.getDynamicProperty("ia:st");
  if (typeof id != "string") return;
  var dm = e.dimension,
    l = e.location,
    bp = v3(Math.floor(l.x), Math.floor(l.y), Math.floor(l.z)),
    bk = it.getDynamicProperty("ia:bk") || 0,
    fv = it.getDynamicProperty("ia:sv") || 1,
    bc = v3(bp.x + 0.5, bp.y + 0.5, bp.z + 0.5),
    pre = new Set();
  for (var x0 of dm.getEntities({ location: bc, maxDistance: 2 })) pre.add(x0.id);
  try {
    w.structureManager.place(id, dm, bp, {
      includeBlocks: false,
      includeEntities: true,
    });
  } catch (x) {
    return;
  }
  sy.runTimeout(function () {
    if (!e.isValid) return;
    for (var x1 of dm.getEntities({ location: bc, maxDistance: 2 }))
      if (
        !pre.has(x1.id) &&
        x1.id != e.id &&
        x1.typeId != "ia:stash" &&
        !isP(x1) &&
        !(x1.typeId == "ia:cargo_hold" && x1.getDynamicProperty("ia:own") == e.id)
      )
        x1.remove();
    var st = dm.getEntities({
      type: "ia:stash",
      location: bc,
      maxDistance: 2,
    })[0];
    if (!st) return;
    var s2 = inv(st),
      cn = inv(e),
      h = hcn(e, s),
      oh = Math.max(0, s.d.invSize - 54),
      t0 = Math.min.apply(null, s.d.slots.inventory || [0]);
    for (var i = 0; i < s2.size; i++) {
      var y = s2.getItem(i);
      if (!y) continue;
      var lg = fv >= 2 ? i : i < 64 ? i : 54 + i - 64;
      if (fv < 2 && bk && oh) {
        if (lg >= t0 && lg < t0 + oh) lg = 54 + lg - t0;
        else if (lg >= 54 && lg < 54 + oh) lg = t0 + lg - 54;
      }
      if (cn && lg < cn.size && !cn.getItem(lg)) s2.moveItem(i, lg, cn);
      else if (
        h &&
        cn &&
        lg >= cn.size &&
        lg - cn.size < h.size &&
        !h.getItem(lg - cn.size)
      )
        s2.moveItem(i, lg - cn.size, h);
      else {
        dm.spawnItem(y, e.location);
        s2.setItem(i);
      }
    }
    s.bank = 0;
    e.setDynamicProperty("ia:bank", 0);
    st.remove();
    w.structureManager.delete(id);
  }, 1);
}
function hsz(e, s) {
  if (s.hz === undefined) {
    var c = inv(e);
    if (!c) return 0;
    s.hz = Math.max(0, s.d.invSize - c.size);
  }
  return s.hz;
}
function ohl(e) {
  var id = e.getDynamicProperty("ia:hold"),
    h = typeof id == "string" ? w.getEntity(id) : undefined;
  if (!h)
    for (var x of e.dimension.getEntities({
      type: "ia:cargo_hold",
      location: e.location,
      maxDistance: 6,
    }))
      if (x.getDynamicProperty("ia:own") == e.id) {
        h = x;
        break;
      }
  return h;
}
function mig(e, s) {
  if (hsz(e, s) || e.getDynamicProperty("ia:hold") === undefined) return true;
  var cn = inv(e),
    h = ohl(e),
    oh = Math.max(0, s.d.invSize - 54),
    t0 = Math.min.apply(null, s.d.slots.inventory || [0]);
  if (!cn || (!h && (s.mt = (s.mt || 0) + 1) < 30)) return false;
  if (h) {
    var hc = inv(h);
    if (s.bank) for (var j = 0; j < oh; j++) cn.swapItems(t0 + j, 54 + j, cn);
    for (var j2 = 0; j2 < oh && j2 < hc.size; j2++) {
      var y = hc.getItem(j2);
      if (!y) continue;
      var L2 = s.bank ? t0 + j2 : 54 + j2;
      if (L2 < cn.size && !cn.getItem(L2)) cn.setItem(L2, y);
      else e.dimension.spawnItem(y, e.location);
      hc.setItem(j2);
    }
    h.remove();
  }
  s.bank = 0;
  e.setDynamicProperty("ia:bank", 0);
  e.setDynamicProperty("ia:hold", undefined);
  return true;
}
function pkt(e, s) {
  if (T % 20 == 0 && e.nameTag) {
    if (e.nameTag != UIT[s.k] && e.nameTag.indexOf("§i§a") != 0)
      e.setDynamicProperty("ia:name", e.nameTag);
    e.nameTag = "";
  }
  if (!s.mg && T % 20 == 0) s.mg = mig(e, s);
  if (T % 100 == 0) alc(e);
  if (T % 20 == 0) uik(e, s);
  var rr = e.getComponent("minecraft:rideable");
  if (s.pk > T || (s.co || 0) > 0) {
    if (rr && !rr.getRiders().length) e.triggerEvent("ia:board_off");
  } else if (!rr && T % 5 == 0) e.triggerEvent("ia:board_on");
}
function uik(e, s) {
  var c = inv(e),
    n = s.d.visibleSize;
  if (!c || n >= c.size) return;
  var id = "ia:ui_key_" + s.k,
    it = c.getItem(n);
  if (it && it.typeId == id) return;
  if (it) e.dimension.spawnItem(it, e.location);
  try {
    c.setItem(n, new IS(id, 1));
  } catch (x) { }
}
function ukey(it) {
  return it.typeId.indexOf("ia:ui_key_") == 0;
}
function hcn(e, s) {
  if (!hsz(e, s)) return undefined;
  var h = s.he;
  if (!h || !h.isValid) {
    var id = e.getDynamicProperty("ia:hold");
    h = typeof id == "string" ? w.getEntity(id) : undefined;
    if (!h) {
      var nb = e.dimension.getEntities({
        type: "ia:cargo_hold",
        location: e.location,
        maxDistance: 6,
      });
      for (var x of nb)
        if (x.getDynamicProperty("ia:own") == e.id) {
          h = x;
          break;
        }
    }
    if (!h) {
      h = e.dimension.spawnEntity("ia:cargo_hold", e.location);
      h.setDynamicProperty("ia:own", e.id);
    }
    e.setDynamicProperty("ia:hold", h.id);
    s.he = h;
  }
  return inv(h);
}
function rmv(e, s) {
  if (s.cpe && s.cpe.isValid) s.cpe.remove();
  if (s.lde && s.lde.isValid) s.lde.remove();
  var cm0 = cmf(e.id);
  if (cm0) cmr(cm0);
  if (s.he && s.he.isValid) s.he.remove();
  slo(e.dimension, s);
  w.setDynamicProperty("ia:l:" + e.id, undefined);
  M.delete(e.id);
  L.delete(e.id);
  e.remove();
}
function bks(e, s) {
  var cn = inv(e),
    h = hcn(e, s);
  if (!cn || !h) return;
  var t0 = Math.min.apply(null, s.d.slots.inventory);
  for (var j = 0; j < hsz(e, s); j++) cn.swapItems(t0 + j, j, h);
  s.bank = s.bank ? 0 : 1;
  e.setDynamicProperty("ia:bank", s.bank);
}

function ibn(it) {
  return it.typeId == "minecraft:banner" || /_banner$/.test(it.typeId);
}
function dyc(it) {
  var m = /^minecraft:(\w+)_dye$/.exec(it.typeId);
  return m ? DC[m[1]] : undefined;
}
function bnc(it) {
  var m = /^minecraft:(\w+)_banner$/.exec(it.typeId),
    c = m ? m[1] : null;
  if (!c) {
    var q = /banner\.(\w+)/.exec(it.localizationKey || "");
    c = q ? q[1] : "white";
  }
  c =
    { silver: "light_gray", lightBlue: "light_blue", lightblue: "light_blue" }[
    c
    ] || c;
  return DC[c] !== undefined ? DC[c] : DC.white;
}
function bdc(c) {
  var r = ((c >> 16) & 255) / 255,
    g = ((c >> 8) & 255) / 255,
    b = (c & 255) / 255,
    mx = Math.max(r, g, b),
    mn = Math.min(r, g, b),
    v = mx,
    sa = mx == 0 ? 0 : (mx - mn) / mx,
    h = 0;
  if (mx != mn) {
    if (mx == r) h = ((g - b) / (mx - mn)) % 6;
    else if (mx == g) h = (b - r) / (mx - mn) + 2;
    else h = (r - g) / (mx - mn) + 4;
    h /= 6;
    if (h < 0) h += 1;
  }
  v = cl(v, 0.18, 0.95);
  var i = Math.floor(h * 6),
    f = h * 6 - i,
    p = v * (1 - sa),
    q = v * (1 - f * sa),
    t = v * (1 - (1 - f) * sa),
    a1,
    a2,
    a3;
  switch (i % 6) {
    case 0:
      a1 = v;
      a2 = t;
      a3 = p;
      break;
    case 1:
      a1 = q;
      a2 = v;
      a3 = p;
      break;
    case 2:
      a1 = p;
      a2 = v;
      a3 = t;
      break;
    case 3:
      a1 = p;
      a2 = q;
      a3 = v;
      break;
    case 4:
      a1 = t;
      a2 = p;
      a3 = v;
      break;
    default:
      a1 = v;
      a2 = p;
      a3 = q;
  }
  return (
    (Math.round(a1 * 255) << 16) |
    (Math.round(a2 * 255) << 8) |
    Math.round(a3 * 255)
  );
}
function idc(it) {
  var d = it.getComponent("minecraft:dyeable");
  if (!d || !d.color) return -1;
  var c = d.color;
  return (
    (Math.round(c.red * 255) << 16) |
    (Math.round(c.green * 255) << 8) |
    Math.round(c.blue * 255)
  );
}
function okk(ty, it, s, sn) {
  var id = it.typeId;
  if (ty == "boiler") return ft(it) > 0;
  if (ty == "booster") return id == "minecraft:firework_rocket";
  if (ty == "weapon") return !!WPI[id];
  if (ty == "upgrade") return !!UPG[id] && !sn[id];
  if (ty == "banner") return ibn(it);
  if (ty == "dye") return dyc(it) !== undefined;
  return true;
}
function tcg(e, s, it) {
  var cn = inv(e);
  for (var p of s.d.slots.inventory || []) {
    if (p >= cn.size) break;
    if (!cn.getItem(p)) {
      cn.setItem(p, it);
      return;
    }
  }
  var h = hcn(e, s);
  if (h)
    for (var j = 0; j < hsz(e, s); j++)
      if (!h.getItem(j)) {
        h.setItem(j, it);
        return;
      }
  e.dimension.spawnItem(it, e.location);
}
function wrn(e, ty) {
  var p = e.dimension.getPlayers({
    location: e.location,
    maxDistance: 8,
    closest: 1,
  })[0];
  if (p)
    say(p, {
      translate: "ia.msg.wrong_slot",
      with: { rawtext: [{ translate: "immersive_aircraft.slot." + ty }] },
    });
}
function vld(e, s) {
  var cn = inv(e);
  if (!cn) return;
  var sn = {};
  for (var ty in s.d.slots) {
    if (ty == "inventory") continue;
    for (var p of s.d.slots[ty]) {
      var it = cn.getItem(p);
      if (!it) continue;
      var ok = okk(ty, it, s, sn);
      if (ty == "upgrade" && ok) sn[it.typeId] = 1;
      var mx = ty == "boiler" || ty == "booster" ? 64 : 1;
      if (!ok) {
        cn.setItem(p);
        tcg(e, s, it);
        wrn(e, ty);
      } else if (it.amount > mx) {
        var ex = it.clone();
        ex.amount = it.amount - mx;
        it.amount = mx;
        cn.setItem(p, it);
        tcg(e, s, ex);
      }
    }
  }
}
function usn(cn, s, skip) {
  var sn = {};
  for (var q of s.d.slots.upgrade || []) {
    if (q == skip) continue;
    var u = cn.getItem(q);
    if (u) sn[u.typeId] = 1;
  }
  return sn;
}
function cani(e, s, it, nf) {
  var cn = inv(e);
  if (!cn || !it) return false;
  var sn = usn(cn, s, -1);
  for (var ty in s.d.slots) {
    if (ty == "inventory") continue;
    if (nf && (ty == "boiler" || ty == "booster")) continue;
    if (!okk(ty, it, s, sn)) continue;
    for (var p2 of s.d.slots[ty]) {
      var o = cn.getItem(p2);
      if (!o) return true;
      if (
        (ty == "boiler" || ty == "booster") &&
        o.isStackableWith(it) &&
        o.amount < o.maxAmount
      )
        return true;
    }
  }
  var cs = csm(it);
  if (cs) {
    var q2 = (s.d.slots[cs] || [])[0];
    if (q2 === undefined) return true;
    var o3 = cn.getItem(q2);
    if (o3 && csk(o3) != csk(it)) return true;
  }
  return false;
}
function csm(it) {
  return ibn(it) ? "banner" : dyc(it) !== undefined ? "dye" : null;
}
function csk(it) {
  return ibn(it) ? "b" + bnc(it) : "d" + dyc(it);
}
function ins(e, s, p, nf) {
  var pc = p.getComponent("minecraft:inventory").container,
    sl = p.selectedSlotIndex,
    it = pc.getItem(sl),
    cn = inv(e);
  if (!it || !cn) return;
  var cr = p.getGameMode() == GameMode.Creative,
    sn = usn(cn, s, -1);
  for (var ty in s.d.slots) {
    if (ty == "inventory") continue;
    if (nf && (ty == "boiler" || ty == "booster")) continue;
    if (!okk(ty, it, s, sn)) continue;
    var mx = ty == "boiler" || ty == "booster" ? 64 : 1;
    for (var p2 of s.d.slots[ty]) {
      var o = cn.getItem(p2),
        n = 0;
      if (!o) {
        n = Math.min(mx, it.amount);
        var y = it.clone();
        y.amount = n;
        cn.setItem(p2, y);
      } else if (
        (ty == "boiler" || ty == "booster") &&
        o.isStackableWith(it) &&
        o.amount < o.maxAmount
      ) {
        n = Math.min(it.amount, o.maxAmount - o.amount);
        o.amount += n;
        cn.setItem(p2, o);
      }
      if (n > 0) {
        if (!cr) {
          if (it.amount > n) {
            it.amount -= n;
            pc.setItem(sl, it);
          } else pc.setItem(sl);
        }
        e.dimension.playSound("random.click", e.location, {
          volume: 0.6,
          pitch: 1.4,
        });
        say(p, {
          rawtext: [
            { text: "§a" },
            { translate: "immersive_aircraft.slot." + ty },
          ],
        });
        return;
      }
    }
  }
  var cs = csm(it);
  if (!cs) return;
  var q2 = (s.d.slots[cs] || [])[0];
  if (q2 === undefined) {
    say(p, {
      rawtext: [
        { text: "§e" },
        {
          translate: cs == "banner" ? "ia.msg.no_banner" : "ia.msg.no_dye",
          with: {
            rawtext: (cs == "banner" ? ["biplane", "airship", "cargo_airship"] : ["airship", "cargo_airship", "warship"]).map(function (k) {
              return { translate: "item.ia:" + k };
            }),
          },
        },
      ],
    });
    return;
  }
  var o3 = cn.getItem(q2);
  if (!o3 || csk(o3) == csk(it)) return;
  var y3 = it.clone();
  y3.amount = 1;
  cn.setItem(q2, y3);
  if (!cr) {
    if (it.amount > 1) {
      it.amount -= 1;
      pc.setItem(sl, it);
    } else pc.setItem(sl);
  }
  var lf = pc.addItem(o3);
  if (lf) p.dimension.spawnItem(lf, p.location);
  e.dimension.playSound("random.click", e.location, { volume: 0.6, pitch: 1.4 });
  say(p, { rawtext: [{ text: "§a" }, { translate: "immersive_aircraft.slot." + cs }] });
}

function flh(e) {
  var bb = e.getAABB(),
    c = bb.center,
    ex = bb.extent,
    x0 = Math.floor(c.x - ex.x + 0.001),
    x1 = Math.ceil(c.x + ex.x - 0.001),
    y0 = Math.floor(c.y - ex.y + 0.001),
    y1 = Math.ceil(c.y + ex.y - 0.001),
    z0 = Math.floor(c.z - ex.z + 0.001),
    z1 = Math.ceil(c.z + ex.z - 0.001),
    mn = c.y - ex.y + 0.001,
    h = 0,
    dm = e.dimension;
  for (var x = x0; x < x1; x++)
    for (var y = y0; y < y1; y++)
      for (var z = z0; z < z1; z++) {
        var b = gbl(dm, v3(x, y, z));
        if (!b || !(b.isLiquid || b.isWaterlogged)) continue;
        var ab = gbl(dm, v3(x, y + 1, z)),
          sf = y + (ab && (ab.isLiquid || ab.isWaterlogged) ? 1 : 0.8889);
        if (sf >= mn) h = Math.max(h, sf - mn);
      }
  return h;
}
function spp(e, s, k, v) {
  var o = s.pc[k];
  if (o === v) return;
  if (typeof v == "number" && typeof o == "number" && Math.abs(o - v) < 0.0005)
    return;
  s.pc[k] = v;
  e.setProperty(k, v);
}
function syn(e, s, rs) {
  var c = gc(),
    og = e.isOnGround,
    wx = og ? v3(0, 0, 0) : wnd(e, s),
    h = s.ht,
    wb = h > 0 ? ((Math.sin(h) * h * Math.max(0, s.dw)) / 10) * s.hd : 0;
  spp(e, s, "ia:rx", cl(s.pit + wx.z + wb, -720, 720));
  spp(e, s, "ia:rz", cl(s.rol + wx.x, -720, 720));
  spp(e, s, "ia:ix", cl(s.px.s, -1, 1));
  spp(e, s, "ia:iy", cl(s.py.s, -1, 1));
  spp(e, s, "ia:iz", cl(s.pz.s, -1, 1));
  spp(e, s, "ia:engine", cl(pw(e, s), 0, 1));
  spp(e, s, "ia:prop", cl(psp(e, s), 0, 4));
  spp(e, s, "ia:spin", cl(s.su, 0, 16));
  spp(e, s, "ia:health", cl(s.hp, 0, 1));
  var vv = sv(s);
  spp(e, s, "ia:speed", cl(ln(vv), 0, 16));
  spp(e, s, "ia:vy", cl(vv.y, -16, 16));
  spp(e, s, "ia:fluid", cl(s.fh, 0, 8));
  spp(e, s, "ia:boost", Math.round(cl(s.bo, 0, 100000)));
  spp(e, s, "ia:trails", !!c.enableTrails);
  spp(e, s, "ia:dye", s.dye >= 0 ? bdc(s.dye) : -1);
  var cn = inv(e),
    sa = 16383998,
    bn = -1;
  if (cn) {
    var ds = (s.d.slots.dye || [])[0];
    if (ds !== undefined) {
      var di = cn.getItem(ds);
      if (di && dyc(di) !== undefined) sa = dyc(di);
    }
    var bs = (s.d.slots.banner || [])[0];
    if (bs !== undefined) {
      var bi = cn.getItem(bs);
      if (bi && ibn(bi)) bn = bnc(bi);
    }
  }
  spp(e, s, "ia:sail", sa);
  spp(e, s, "ia:banner", bn);
  var R = null;
  for (var k = 0; k < s.d.ws; k++) {
    var W = s.wp[k];
    spp(e, s, "ia:wpn" + k, W ? WPI[W.id].id : 0);
    if (W) {
      var g = gun(rs, W.off),
        gq = g && W.t == "rc" ? pst(g) : null,
        dw = gq && gq.rcT >= T - 6 ? nm(ad(gq.rcp, sc(g.getHeadLocation(), -1))) : g ? g.getViewDirection() : fw(s);
      R = R || tp(rmx(s));
      var lc = mv(R, dw);
      spp(
        e,
        s,
        "ia:aim" + k + "y",
        wr((Math.atan2(-lc.x, lc.z) * 180) / Math.PI),
      );
      spp(
        e,
        s,
        "ia:aim" + k + "p",
        cl((Math.asin(cl(-lc.y, -1, 1)) * 180) / Math.PI, -90, 90),
      );
      var q = W.ls[0];
      if (q && k < 2) spp(e, s, "ia:spin" + k, ((q.rl * 180) / Math.PI) % 360);
    }
  }
  if (s.k == "warship") {
    spp(e, s, "ia:tyaw", cl(-s.tyw.s, -180, 180));
    spp(e, s, "ia:tpitch", cl(-s.tpt.s, -180, 180));
    spp(e, s, "ia:tcd", cl(s.tcd, 0, 1));
  }
  var hc = e.getComponent("minecraft:health"),
    hv = Math.max(1, Math.ceil(s.hp * 20));
  if (hc && s.hpo != hv) {
    hc.setCurrentValue(hv);
    s.hpo = hv;
  }
}

function myw(e, s, p, q, m) {
  if (lst(q) && s.d.adapt && m == 0) {
    var sp = P(s, "yawSpeed");
    return cl((-wr(p.getRotation().y - s.yaw) - s.px.s * sp * 8) / 20, -1, 1);
  }
  return m;
}
function mpt(e, s, p, q, m) {
  if (lst(q) && s.d.adapt && s.d.cls == "airplane" && !e.isOnGround && m == 0) {
    var sp = P(s, "pitchSpeed");
    return cl((p.getRotation().x - s.pit - s.pz.s * sp * 8) / 20, -1, 1);
  }
  return m;
}
function pas(id) {
  var n = id.replace("minecraft:", "");
  if (/_block$|grass_path|_planks|_log|_slab|_stairs|_wall/.test(n))
    return false;
  return PSB.test(n);
}
function dsm(e, s, p) {
  var rr = e.getComponent("minecraft:rideable");
  if (!rr) return;
  rr.ejectRider(p);
  s.aly = 0;
  var bw = s.d.size[0] * Math.SQRT2,
    pw2 = 0.6 * Math.SQRT2,
    of = (bw + pw2 + 1e-5) / 2,
    yw = rd(s.yaw + s.d.dismountRot),
    x = -Math.sin(yw),
    z = Math.cos(yw),
    n = Math.max(Math.abs(x), Math.abs(z)),
    l = e.location,
    t = v3(l.x + (x * of) / n, l.y, l.z + (z * of) / n),
    dm = e.dimension;
  sy.run(function () {
    if (!p.isValid) return;
    var b0 = gbl(dm, t),
      b1 = gbl(dm, v3(t.x, t.y + 1, t.z)),
      bl = gbl(dm, v3(t.x, t.y - 1, t.z));
    if (
      b0 &&
      b1 &&
      bl &&
      (b0.isAir || b0.isLiquid || pas(b0.typeId)) &&
      (b1.isAir || b1.isLiquid || pas(b1.typeId)) &&
      !bl.isAir &&
      !bl.isLiquid
    )
      p.teleport(v3(t.x, Math.floor(t.y), t.z));
  });
}
function own(e) {
  var o = e.getDynamicProperty("ia:ow");
  return typeof o == "string" ? o : undefined;
}
function onm(e) {
  var n = e.getDynamicProperty("ia:on");
  return typeof n == "string" ? n : "?";
}
function lkk(e) {
  return e.getDynamicProperty("ia:lk") === true;
}
function mng(p, e) {
  var o = own(e);
  return !o || o == p.id || p.commandPermissionLevel >= CommandPermissionLevel.GameDirectors;
}
function blk(p, e) {
  return lkk(e) && !mng(p, e);
}
function lkm(p, e) {
  say(p, { rawtext: [{ text: "§c" }, { translate: "ia.lock.locked", with: [onm(e)] }] });
}
function pku(p, e, s) {
  if (!e.isValid || s.hp <= 0 || s.pu) return;
  if (blk(p, e)) return lkm(p, e);
  if (rdr(e).length) return say(p, { translate: "ia.pickup.riders" });
  if (s.hk) return say(p, { translate: "ia.pickup.hook" });
  if ((!e.isOnGround && !e.isInWater) || ln(vl(s)) > 0.08)
    return say(p, { translate: "ia.pickup.moving" });
  if (s.hp < 1) return say(p, { translate: "ia.pickup.repair" });
  s.pu = true;
  s.dl = p.location;
  stz(e, s, mki(e, s));
  rmv(e, s);
  p.dimension.playSound("random.pop", p.location);
  say(p, { translate: "ia.pickup.done" });
}
function lkd(p) {
  var x = p.getRotation().x;
  return cl((-x - 30) / 25, 0, 1) - cl((x - 30) / 25, 0, 1);
}
function lki(p) {
  var x = p.getRotation().x;
  return cl((-x - 12) / 28, 0, 1) - cl((x - 12) / 28, 0, 1);
}
function apt(e, s, p) {
  var sp = P(s, "pitchSpeed");
  return cl((p.getRotation().x - s.pit - s.pz.s * sp * 8) / 20, -1, 1);
}
function tpl(e, s, rs) {
  var r2 = rdr(e),
    pi = r2[0];
  if (!isP(pi)) {
    s.mx = 0;
    s.my = 0;
    s.mz = 0;
    s.tx = 0;
    s.lu = 0;
    s.ct = 0;
    s.ap = false;
    return;
  }
  var m2 = pi.inputInfo.getMovementVector(),
    q2 = pst(pi),
    fx = cl(m2.x, -1, 1),
    fy = cl(m2.y, -1, 1);
  s.mx = myw(e, s, pi, q2, fx);
  var lk = lst(q2);
  if (s.d.cls == "airplane") {
    s.my = fy;
    s.tx = Math.max(0, fy);
    if (lk) {
      s.mz = apt(e, s, pi);
      s.lu = cl((-pi.getRotation().x - 2) / 18, 0, 1);
    } else {
      var sp2 = P(s, "pitchSpeed"),
        tg = e.isOnGround ? 0 : -fy * 12;
      s.mz = cl((tg - s.pit - s.pz.s * sp2 * 8) / 20, -1, 1);
      s.lu = Math.max(0, fy);
    }
    if (s.oof && !e.isOnGround) {
      var lp = lk ? pi.getRotation().x : -fy * 12;
      s.mz = cl(
        (Math.max(lp, (s.agl || 99) > 7 ? 14 : 0) -
          s.pit -
          s.pz.s * P(s, "pitchSpeed") * 8) /
        20,
        -1,
        1,
      );
    }
  } else {
    s.my = lk ? lki(pi) : lkd(pi);
    if ((s.d.cls == "airship" || s.d.cls == "warship") && gc().airshipCruise) {
      var o2 = (s.ct = Math.max(0, s.ct || 0));
      if (Math.abs(fy) > 0.2) s.ct = cl(o2 + fy * 0.02, 0, 1);
      if (Math.abs(s.ct) < 0.015 && Math.abs(o2) >= 0.015) s.ct = 0;
      s.crv = !s.ct && fy < -0.2 ? (s.crv || 0) + 1 : 0;
      s.mz = s.ct || (s.crv > 10 ? fy * 0.3 : 0);
      if (s.ct != o2 && (T % 4 == 0 || !s.ct || s.ct == 1))
        say(pi, {
          translate: "ia.msg.throttle",
          with: [Math.round(s.ct * 100) + "%"],
        });
    } else s.mz = fy;
  }
  if (s.ap) {
    if (fy < -0.8 && s.d.cls == "airplane") apo(e, s, pi, false);
    else apc(e, s, pi);
  }
}

function tk(e, s) {
  var c = gc(),
    d = s.d,
    rs = rdr(e),
    pi = rs[0],
    l = e.location,
    og = e.isOnGround,
    iw = e.isInWater;
  upg(e, s);
  s.oof = d.fuelType != "fat" && rs.length > 0 && ut(e, s) == 0;
  s.tgr = og || iw || !rs.length ? 0 : Math.max(s.tgr || 0, s.tg);
  s.stl = d.cls == "airplane" && isP(pi) && !og && !iw && !s.ap && !s.oof && !s.wf && s.tg <= 0.001 && s.tgr > 0.2 && c.nosedives ? (s.stl || 0) + 1 : 0;
  ndv(e, s, c, rs, pi, og, iw);
  if (!e.isValid) return;
  if ((s.oof || s.stl) && !og && s.tc % 5 == 0) {
    var gh = null;
    try {
      gh = e.dimension.getBlockFromRay(l, v3(0, -1, 0), {
        maxDistance: 12,
        includeLiquidBlocks: true,
      });
    } catch (x) { }
    s.agl = gh ? l.y - gh.block.location.y : 99;
  }
  if (c.wearPerMinute > 0 && rs.length && !og && !iw) {
    s.hp -=
      c.wearPerMinute /
      120000 /
      Math.max(1, (d.props.durability || 1) * s.u.durability);
    if (s.hp <= 0.02) {
      s.hp = 0.02;
      if (!s.wf) {
        s.wf = true;
        if (isP(pi)) say(pi, { translate: "ia.wear.failed" });
      }
    }
    if (T % 20 == 0) e.setDynamicProperty("ia:hp", s.hp);
  }
  if (s.wf && s.hp >= 0.25) s.wf = false;
  if (s.k == "bamboo_hopper") s.fh = flh(e);
  if (s.lm && s.pl) {
    var ax = l.x - s.pl.x,
      ay = l.y - s.pl.y,
      az = l.z - s.pl.z,
      hx = Math.abs(s.lm.x) > 0.015 && Math.abs(ax) < Math.abs(s.lm.x) * 0.5,
      hz = Math.abs(s.lm.z) > 0.015 && Math.abs(az) < Math.abs(s.lm.z) * 0.5,
      vc =
        Math.abs(ay - s.lm.y) > 1e-3 && Math.abs(ay) < Math.abs(s.lm.y) - 1e-3;
    if ((hx || hz) && ((s.hop || 0) > 0 || (og && stp(e, s, l)))) {
      hx = false;
      hz = false;
    }
    if (hx || hz || vc) {
      var er = Math.sqrt(
        (ax - s.lm.x) * (ax - s.lm.x) +
        (ay - s.lm.y) * (ay - s.lm.y) +
        (az - s.lm.z) * (az - s.lm.z),
      ),
        mp = ln(s.lm);
      if (er <= mp + 1e-6) {
        var co = er - (vc ? Math.abs(s.lg) : 0) - 0.05;
        if (co > 0) {
          var rp = 1 - (s.ht + 1) / 10;
          if (rp > 1e-4) col(e, s, co * rp * rp, pi);
        }
      }
      if (hx) s.vx = 0;
      if (hz) s.vz = 0;
      if (vc) s.vy = 0;
    }
  }
  if (!e.isValid) return;
  if (s.hop > 0) {
    s.hop--;
    if (l.y < s.hpy) s.vy = Math.max(s.vy, 0.18);
  }
  s.prol = s.rol;
  if (og) s.rol *= 0.9;
  else s.rol = -s.px.s * P(s, "rollFactor") * (1 - s.iwl);
  if (isNaN(s.vx) || isNaN(s.vy) || isNaN(s.vz)) {
    s.vx = 0;
    s.vy = 0;
    s.vz = 0;
  }
  s.iwl = iw ? Math.min(1, s.iwl + 0.05) : Math.max(0, s.iwl - 0.05);
  wpu(e, s);
  if (s.tc % 10 == 0) {
    s.l2x = s.lx;
    s.l2y = s.ly;
    s.l2z = s.lz;
    s.lx = l.x;
    s.ly = l.y;
    s.lz = l.z;
    if (s.l2x == 0 && s.l2y == 0 && s.l2z == 0) {
      s.l2x = s.lx;
      s.l2y = s.ly;
      s.l2z = s.lz;
    }
  }
  if (rs.length) tpl(e, s, rs);
  else {
    s.mx = 0;
    s.my = 0;
    s.mz = 0;
  }
  rs = rdr(e);
  pi = rs[0];
  if (s.ht > 0) s.ht--;
  if (s.dw > 0) s.dw = Math.max(0, s.dw - 1);
  if (s.fc > 0) s.fc--;
  s.tc++;
  if (ilv(e) && s.tc % 10 == 0) {
    hrt(e, s, 4, { cause: "lava" });
    if (!e.isValid) return;
  }
  var b0 = s.bo;
  if (s.bo > 0) s.bo--;
  uvl(e, s, rs);
  if (b0 > 0) abo(s);
  uct(e, s, rs);
  if (T % 2 == 0) aen(e, s, rs);
  uI(s.px, s.mx);
  uI(s.py, s.my);
  uI(s.pz, s.mz);
  if (
    c.regenerateHealthEveryNTicks > 0 &&
    w.getAbsoluteTime() % c.regenerateHealthEveryNTicks == 0 &&
    s.hp < 1
  ) {
    s.hp = Math.min(1, s.hp + 0.05 / P(s, "durability"));
    e.setDynamicProperty("ia:hp", s.hp);
  }
  if (isP(pi)) {
    sco("ia_distance", pi, Math.floor(ln(sv(s)) * 100 + 0.5));
    sco("ia_time", pi, 1);
  }
  s.ep.st = P(s, "acceleration") / d.reaction;
  uI(s.ep, s.tg * (iw && !d.underwater ? 0.1 : 1));
  s.su = Math.max(0, s.su + (s.ep.v - s.ep.l) - 0.01);
  s.er = (s.er + psp(e, s)) % 1000;
  if (!rs.length && s.tg > 0) {
    s.tg = 0;
    e.setDynamicProperty("ia:tg", 0);
  }
  s.es += pw(e, s) * 0.25;
  if (s.es > 1) {
    s.es--;
    if (flw(e, s)) s.es -= Math.floor(Math.random() * 2);
    e.dimension.playSound(
      "ia." + d.sound,
      v3(l.x, l.y + d.size[1] * 0.5, l.z),
      { volume: Math.min(1, 0.25 + s.su), pitch: Math.random() * 0.1 + 0.95 },
    );
  }
  if (s.fu.length) cfu(s, fcn(s));
  if (rs.length) {
    rfl(e, s, pi);
    fms(e, s, pi);
  } else s.lfs = "N";
  s.mw = Math.max(0, s.mw - 1);
  for (var k in s.cu) s.cu[k] = Math.max(0, s.cu[k] - 1);
  hwa(e, s);
  if (d.cls == "gyrodyne" && isP(pi)) {
    var xh = pi.getComponent("minecraft:player.exhaustion");
    if (xh)
      xh.setCurrentValue(
        Math.min(xh.effectiveMax, xh.currentValue + fcn(s) * 0.025),
      );
  }
  if (s.k == "warship") wst(e, s, rs);
  hkt(e, s);
  if (T % 2 == 0 && (s.u.searchlight > 1.5 || s.slk || s.pc["ia:beam"] >= 0)) slt(e, s, rs);
  if (hsz(e, s) && T % 5 == 0) {
    hcn(e, s);
    var hh = s.he;
    if (
      hh &&
      hh.isValid &&
      (hh.dimension.id != e.dimension.id ||
        ln(ad(hh.location, sc(l, -1))) > 0.5)
    )
      hh.teleport(l, { dimension: e.dimension });
  }
  if (T % 10 == 0) vld(e, s);
  if (s.dv) dvp(e, s);
  if (s.mv) mvt(e, s, rs);
  else if (s.hld) {
    if (og || !rs.length) s.hld = 0;
    else s.rol = s.hld;
  }
  s.pit = s.pit - Math.floor((s.pit + 180) / 360) * 360;
  s.yaw = wr(s.yaw);
  var cv = e.getVelocity();
  e.applyImpulse(v3(s.vx - cv.x, s.vy - cv.y, s.vz - cv.z));
  e.setRotation({ x: 0, y: s.yaw });
  s.pl = e.location;
  s.lm = v3(s.vx, s.vy, s.vz);
  syn(e, s, rs);
  if (T % 20 == 0) {
    e.setDynamicProperty("ia:fu", s.fu.join(","));
    e.setDynamicProperty("ia:p", s.pit);
  }
}

function tch(p) {
  try {
    return p.inputInfo.lastInputModeUsed == InputMode.Touch;
  } catch (x) {
    return false;
  }
}
function hnd(p) {
  var eq = p.getComponent("minecraft:equippable");
  return eq ? eq.getEquipment(EquipmentSlot.Mainhand) : undefined;
}
function pcm(p) {
  var v = p.getDynamicProperty("ia:cam");
  return v === undefined ? !!gc().useThirdPersonByDefault : !!v;
}
function hul(s) {
  var h = cl(s.hp, 0, 1),
    n = Math.round(h * 10),
    k = h > 0.6 ? "§a" : h > 0.25 ? "§e" : "§c",
    b = "";
  for (var i = 0; i < 10; i++) b += (i < n ? k : "§8") + "|";
  return { rawtext: [{ text: "§7" }, { translate: "ia.hud.hull" }, { text: " §8[" + b + "§8] " + k + Math.round(h * 100) + "%" }] };
}
function rhl(e, s, p) {
  var o = [hul(s)],
    q = pst(p);
  if (s.dv) o.push({ rawtext: [{ text: T % 10 < 5 ? "§c§l" : "§6§l" }, { translate: s.dv == 2 ? "ia.hud.down" : s.dvs ? "ia.hud.stall" : "ia.hud.dive" }] });
  if (s.u.parachutes > 1.5 && !e.isOnGround) o.push({ rawtext: [{ text: "§a[" }, { translate: "ia.hud.eject" }, { text: "] §7" }, { translate: tch(p) ? "ia.hud.eject.touch" : "ia.hud.eject.key" }] });
  if (wls(p, e, s).length)
    o.push({ rawtext: [{ text: q.fl ? "§c● " : "§8● §7" }, wnm(p, e, s), { text: q.fl ? " §c" : "" }, { translate: q.fl ? "ia.hud.firing" : "ia.hud.ready" }] });
  var tl = tlh(p);
  if (tl) o.push(tl);
  return o;
}
function hud(e, s, p) {
  var c = gc(),
    o = rhl(e, s, p),
    q = pw(e, s);
  if (s.d.gui == "engine" && c.showHotbarEngineGauge) {
    var f = Math.round(q * 10),
      tg = Math.round(s.tg * 10),
      b = "";
    for (var i = 0; i < 10; i++)
      b += (i < f ? "§a" : i < tg ? "§e" : "§8") + "|";
    o.push({
      rawtext: [
        { text: "§6⚙ " },
        { translate: "ia.hud.engine" },
        { text: " §8[" + b + "§8] §f" + Math.round(q * 100) + "%" },
      ],
    });
  }
  var hd = P(s, "hud") == 0,
    dl = P(s, "dials") == 0;
  if (hd || dl) {
    var v = sv(s),
      sp = v3(v.x * 20, v.y * 20, v.z * 20),
      dr = v3(
        -Math.sin(rd(s.yaw)) * Math.cos(rd(s.pit)),
        -Math.sin(rd(s.pit)),
        Math.cos(rd(s.yaw)) * Math.cos(rd(s.pit)),
      ),
      as = dt(sp, dr),
      sl = SEA[e.dimension.id];
    if (sl === undefined) sl = 63;
    var al = e.location.y - sl,
      vs = v.y * 10,
      hg = (((s.yaw + 180) % 360) + 360) % 360,
      cd = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][
        Math.round(hg / 45) % 8
      ];
    var ar =
      vs < -10 ? "▼▼" : vs < -1 ? "▼" : vs > 10 ? "▲▲" : vs > 1 ? "▲" : "-",
      wn = "";
    if (s.mw > 0) wn += (T % 8 < 4 ? "§c" : "§6") + "[WARNING]";
    for (var k in s.cu)
      if (s.cu[k] > 0) wn += "§e[" + k.replace("_", " ") + "]";
    if (hd)
      o.push({
        text:
          "§6AS §f" +
          as.toFixed(1) +
          "  §6ALT §f" +
          al.toFixed(1) +
          ar +
          "  §6HDG §f" +
          Math.round(hg) +
          "° " +
          cd +
          "  §6ATT §f" +
          Math.round(-s.pit) +
          "°/" +
          Math.round(s.rol) +
          "° " +
          wn,
      });
    if (dl)
      o.push({
        text:
          "§7◷ §f" +
          Math.round(as) +
          " §7AS   ◷ §f" +
          Math.round(al) +
          " §7ALT   ◷ §f" +
          vs.toFixed(1) +
          " §7VS   ◷ §f" +
          cd +
          "   " +
          (s.mw > 0 ? "§c● MAIN" : "§8● MAIN") +
          (s.cu.VOID ? " §6● VOID" : " §8● VOID") +
          (s.cu.DAMAGED ? " §6● DMG" : " §8● DMG"),
      });
    if (s.mw > 0 && T % 4 == 0) {
      s.cw = !s.cw;
      p.playSound("note.bell", { pitch: s.cw ? 1.26 : 2, volume: 1 });
    } else if (
      s.mw == 0 &&
      (s.cu.PULL_UP || s.cu.VOID || s.cu.DAMAGED) &&
      T % 20 == 0
    )
      p.playSound("note.bell", { pitch: 0.667, volume: 1 });
  }
  if (o.length) {
    var rt = [];
    for (var i2 = 0; i2 < o.length; i2++) {
      if (i2) rt.push({ text: "\n" });
      rt.push(o[i2]);
    }
    p.onScreenDisplay.setActionBar({ rawtext: rt });
  }
}
var DSC = {"11": 71, "13": 178, "5": 178, "blocks": 345, "bounce": 234, "cat": 185, "chirp": 185, "creator": 176, "creator_music_box": 73, "far": 174, "flurry": 180, "lava_chicken": 134, "mall": 197, "mellohi": 96, "otherside": 195, "pigstep": 149, "precipice": 299, "relic": 218, "stal": 150, "strad": 188, "tears": 175, "wait": 238, "ward": 251};
var BGM = { "music.game": "dimension.dimensionName0", "music.game.nether": "dimension.dimensionName1", "music.game.end": "dimension.dimensionName2", "music.game.creative": "gameMode.creative", "music.game.water": "tile.water.name" };
var RAD = [
  [/deep_dark/, ["13", "11", "5"]],
  [/hell|crimson|warped|soulsand|basalt/, ["pigstep", "stal", "ward"]],
  [/the_end/, ["tears", "13", "relic"]],
  [/desert|mesa|savanna/, ["far", "blocks", "lava_chicken", "bounce"]],
  [/ocean|river|beach/, ["otherside", "wait", "mellohi"]],
  [/ice|frozen|snow|cold|:grove|peaks|slopes|extreme/, ["flurry", "strad", "creator_music_box"]],
  [/jungle|swamp|lush|mushroom/, ["chirp", "relic", "cat"]],
  [/roofed|pale|dripstone|sulfur/, ["ward", "stal", "11"]],
  [/forest|taiga|cherry|birch/, ["mall", "precipice", "cat"]],
  [/./, ["cat", "blocks", "creator", "otherside"]],
];
var SQN = 0;
function dsk(it) {
  if (!it) return [];
  if (it.typeId == "ia:mixtape") {
    try {
      return JSON.parse(it.getDynamicProperty("ia:tp") || "[]");
    } catch (x) {
      return [];
    }
  }
  var k = it.typeId.slice(21);
  return it.typeId.indexOf("minecraft:music_disc_") == 0 && DSC[k] ? ["record." + k] : [];
}
function msc(it) {
  return dsk(it).length > 0;
}
function sto(s) {
  return !!s && s.u.stereo > 1.5;
}
function tln(t) {
  return BGM[t] ? { rawtext: [{ translate: "ia.st.bg" }, { text: ": " }, { translate: BGM[t] }] } : { translate: "item.record_" + t.slice(7) + ".desc" };
}
function srg(e, s) {
  if (!s.sr) s.sr = { m: e.getDynamicProperty("ia:sm") || 0, t: null, u: 0, n: 0, g: -1, h: -1, c: 0 };
  return s.sr;
}
function stl(e, s) {
  var c = inv(e),
    o = [];
  if (c)
    for (var i of s.d.slots.inventory || []) {
      if (i >= c.size) break;
      for (var t of dsk(c.getItem(i))) if (o.indexOf(t) < 0) o.push(t);
    }
  return o;
}
function spl(e, p) {
  var r = rdr(e)[0];
  return (!!r && r.id == p.id) || e.getDynamicProperty("ia:sk") === false;
}
function smd(e, s, m) {
  var r = srg(e, s);
  r.m = m;
  r.g = r.h = -1;
  e.setDynamicProperty("ia:sm", m);
  if (!m) r.t = null;
}
function sny(e, s, t) {
  var r = srg(e, s);
  r.t = t;
  r.u = T + (BGM[t] ? 240 : DSC[t.slice(7)] || 180) * 20;
  r.n = ++SQN;
  for (var p of rdr(e)) if (isP(p)) say(p, { rawtext: [{ text: "§d" }, { translate: "ia.st.now" }, { text: ": §f" }, tln(t)] });
}
function srb(e) {
  var l = e.location,
    b = "";
  try {
    b = bid(e.dimension.getBiome(l));
    if (e.dimension.id == "minecraft:overworld" && /deep_dark/.test(bid(e.dimension.getBiome(v3(l.x, -45, l.z))))) b = "deep_dark";
  } catch (x) { }
  if (!b) return -1;
  return RAD.findIndex(function (x) {
    return x[0].test(b);
  });
}
function snx(e, s) {
  var r = srg(e, s),
    l;
  if (r.m == 2) {
    if (r.g < 0) return;
    l = RAD[r.g][1].map(function (x) {
      return "record." + x;
    });
    if (l.length > 1)
      l = l.filter(function (x) {
        return x != r.t;
      });
    return sny(e, s, l[Math.floor(Math.random() * l.length)]);
  }
  l = stl(e, s);
  if (!l.length) return smd(e, s, 0);
  sny(e, s, l[(l.indexOf(r.t) + 1) % l.length]);
}
function tst(e, s) {
  if (!sto(s)) {
    if (s.sr) s.sr = null;
    return;
  }
  var r = srg(e, s);
  if (!r.m || !rdr(e).some(isP)) return;
  if (r.m == 2 && T % 20 == 0) {
    var g = srb(e);
    if (g >= 0 && g != r.g) {
      r.c = g == r.h ? r.c + 1 : 1;
      r.h = g;
      if (r.c >= 4 || r.g < 0) {
        r.g = g;
        r.c = 0;
        return snx(e, s);
      }
    } else r.c = 0;
  }
  if (T >= r.u) snx(e, s);
}
function svl(p) {
  var v = p.getDynamicProperty("ia:sv0");
  return typeof v == "number" ? v : 70;
}
function tsp(p, q, r) {
  var s = r && isA(r) ? gs(r) : null,
    a = s && sto(s) && s.sr && s.sr.m && s.sr.t ? s.sr : null;
  if (!a) {
    if (q.sn) {
      q.sn = 0;
      p.stopMusic();
    }
    return;
  }
  var v = svl(p) / 100;
  if (q.sn != a.n) {
    q.sn = a.n;
    p.playMusic(a.t, { volume: v, fade: 0.5, loop: false });
  }
  if (s.hp < 0.35 && T % 40 == 0 && v > 0)
    p.playSound("ia.stereo_crackle", { volume: v * (0.25 + (0.35 - s.hp) * 2), pitch: 0.95 + Math.random() * 0.1 });
}
function sin(e, s, p) {
  var pc = p.getComponent("minecraft:inventory").container,
    sl = p.selectedSlotIndex,
    it = pc.getItem(sl),
    c = inv(e),
    ts = dsk(it);
  if (!ts.length || !c) return;
  var i = (s.d.slots.inventory || []).find(function (x) {
    return x < c.size && !c.getItem(x);
  });
  if (i === undefined) return say(p, { translate: "ia.st.full" });
  c.setItem(i, it);
  pc.setItem(sl);
  e.dimension.playSound("random.click", e.location, { volume: 0.6, pitch: 1.4 });
  if (!rdr(e).length || spl(e, p)) {
    smd(e, s, 1);
    sny(e, s, ts[0]);
  }
  say(p, { rawtext: [{ text: "§d" }, tln(ts[0])] });
}
function stm(p, e) {
  if (!e || !e.isValid) return;
  var s = gs(e),
    r = srg(e, s),
    pl = rdr(e)[0],
    me = !!pl && pl.id == p.id,
    ok = spl(e, p),
    f = new ActionFormData(),
    a = [],
    b = [];
  if (r.m && r.t) b.push({ text: "§6" }, { translate: "ia.st.now" }, { text: ": §f" }, tln(r.t), { text: "\n" });
  if (r.m == 2) b.push({ text: "§a" }, { translate: "ia.st.radio" }, { text: "\n" });
  if (!ok) b.push({ text: "§c" }, { translate: "ia.st.pilot" });
  else if (!stl(e, s).length) b.push({ text: "§7" }, { translate: "ia.st.empty" });
  f.title({ translate: "item.ia:stereo" });
  f.body({ rawtext: b.length ? b : [{ text: "" }] });
  function bt(k, t) {
    f.button(t);
    a.push(k);
  }
  if (ok) {
    if (stl(e, s).length) bt("p", { translate: "ia.st.pick" });
    if (r.m) bt("n", { translate: "ia.st.next" });
    if (r.m != 2) bt("r", { translate: "ia.st.radio" });
    if (r.m) bt("o", { translate: "ia.st.stop" });
  }
  bt("v", { rawtext: [{ translate: "ia.st.volume" }, { text: ": §2" + svl(p) + "%" }] });
  if (me) bt("k", { translate: e.getDynamicProperty("ia:sk") === false ? "ia.st.lock_off" : "ia.st.lock_on" });
  bt("x", { translate: "ia.panel.close" });
  shw(f, p, function (z) {
    if (z.canceled || z.selection === undefined || !e.isValid || !sto(s)) return;
    var x = a[z.selection];
    if (x == "v") return svm(p, e);
    if (x == "k") {
      e.setDynamicProperty("ia:sk", e.getDynamicProperty("ia:sk") === false);
      return stm(p, e);
    }
    if (x == "x" || !spl(e, p)) return;
    if (x == "p") return spk(p, e, s);
    if (x == "n") snx(e, s);
    else if (x == "o") smd(e, s, 0);
    else if (x == "r") {
      smd(e, s, 2);
      r.g = srb(e);
      snx(e, s);
    }
  });
}
function spk(p, e, s) {
  var l = stl(e, s),
    f = new ActionFormData();
  f.title({ translate: "ia.st.pick" });
  for (var t of l) f.button({ rawtext: [{ text: s.sr && s.sr.m && s.sr.t == t ? "§2> " : "" }, tln(t)] });
  shw(f, p, function (z) {
    if (z.canceled || z.selection === undefined || !e.isValid || !sto(s) || !spl(e, p)) return;
    smd(e, s, 1);
    sny(e, s, l[z.selection]);
  });
}
function svm(p, e) {
  var f = new ModalFormData();
  f.title({ translate: "ia.st.volume" });
  f.slider({ translate: "ia.st.volume" }, 0, 100, { valueStep: 5, defaultValue: svl(p) });
  shw(f, p, function (z) {
    if (z.canceled || !z.formValues) return;
    var v = cl(Math.round(+z.formValues[0] || 0), 0, 100);
    if (v == svl(p)) return;
    p.setDynamicProperty("ia:sv0", v);
    pst(p).sn = -1;
  });
}
function mxt(p) {
  var pc = p.getComponent("minecraft:inventory").container,
    sl = p.selectedSlotIndex,
    it = pc.getItem(sl);
  if (!it || it.typeId != "ia:mixtape") return;
  var on = dsk(it),
    l = on.slice();
  for (var i = 0; i < pc.size; i++) {
    var y = pc.getItem(i);
    if (y && y.typeId != "ia:mixtape") for (var t of dsk(y)) if (l.indexOf(t) < 0) l.push(t);
  }
  for (var g in BGM) if (l.indexOf(g) < 0) l.push(g);
  var f = new ModalFormData();
  f.title({ translate: "item.ia:mixtape" });
  f.textField({ translate: "ia.st.tape_name" }, "Mix", { defaultValue: it.nameTag || "" });
  for (var u of l) f.toggle(tln(u), { defaultValue: on.indexOf(u) >= 0 });
  shw(f, p, function (z) {
    if (z.canceled || !z.formValues) return;
    var x = pc.getItem(sl);
    if (!x || x.typeId != "ia:mixtape") return;
    var o = l.filter(function (_, j) {
      return z.formValues[j + 1];
    }).slice(0, 8);
    x.setDynamicProperty("ia:tp", JSON.stringify(o));
    x.nameTag = String(z.formValues[0] || "").slice(0, 40) || undefined;
    lor(x);
    pc.setItem(sl, x);
    say(p, { translate: "ia.st.saved" });
  });
}
var CRL = [], FLR = [], CNP = [], WLK = [], FWK = [], LAD = [];
var DCK = { bamboo_hopper: [1.7, 6.2, 0, 1], warship: [7.2, 1.8, -5, 5], cargo_airship: [3.4, 0.8, -1, 1], airship: [3.25, 0.8, -1, 1] };
var LMP = { biplane: [2, 20], gyrodyne: [1, 44], quadrocopter: [1, 12], bamboo_hopper: [0.5, 50], airship: [1, 28], cargo_airship: [2, 28], warship: [1, 44] };
var DCN = Object.keys(DC);
var CRP = /^minecraft:(wheat|carrots|potatoes|beetroot|melon_stem|pumpkin_stem)$/;
var PGR = { Head: "ia:pilot_helmet", Chest: "ia:pilot_jacket", Legs: "ia:pilot_trousers", Feet: "ia:pilot_boots" };
var COLD = ["§c§o§l§1§r", "§c§o§l§2§r"];
function hs2(s, k) {
  return !!s && s.u[k] > 1.5;
}
function cmp(c) {
  var m = new MolangVariableMap();
  m.setColorRGB("variable.color", { red: ((c >> 16) & 255) / 255, green: ((c >> 8) & 255) / 255, blue: (c & 255) / 255 });
  return m;
}
function dsm2(dm, l, c, sz, lf) {
  var m = cmp(c);
  m.setFloat("variable.size", sz);
  m.setFloat("variable.life", lf);
  spt(dm, "ia:dye_smoke", l, m);
}
function dcn(k) {
  return { translate: "item.fireworksCharge." + (k == "light_blue" ? "lightBlue" : k == "light_gray" ? "silver" : k) };
}
function tkc(e, s, id, n) {
  var c = inv(e);
  if (!c) return false;
  for (var i of s.d.slots.inventory || []) {
    if (i >= c.size) break;
    var it = c.getItem(i);
    if (!it || it.typeId != id) continue;
    if (it.amount > n) {
      it.amount -= n;
      c.setItem(i, it);
    } else c.setItem(i);
    return true;
  }
  return false;
}
function agl(e, m) {
  try {
    var h = e.dimension.getBlockFromRay(e.location, v3(0, -1, 0), { maxDistance: m, includeLiquidBlocks: true });
    return h ? e.location.y - h.block.location.y - 1 : 999;
  } catch (x) {
    return 999;
  }
}
function lit(dm, p, n) {
  var b = gbl(dm, p);
  if (!b || !b.isAir) return null;
  try {
    b.setType("minecraft:light_block_" + n);
    return [dm.id, b.location.x, b.location.y, b.location.z];
  } catch (x) {
    return null;
  }
}
function unl(a) {
  for (var x of a || []) {
    var b = gbl(w.getDimension(x[0]), v3(x[1], x[2], x[3]));
    if (b && b.typeId.indexOf("light_block") >= 0) b.setType("minecraft:air");
  }
}
function slo(dm, s) {
  unl(s.slk);
  s.slk = null;
  s.slp = null;
}
function slt(e, s, rs) {
  var has = s.u.searchlight > 1.5,
    I = cl(+(e.getDynamicProperty("ia:bi") ?? 80), 5, 100) / 100,
    R = cl(+(e.getDynamicProperty("ia:br") ?? 5), 2, 14),
    tm = w.getTimeOfDay(),
    on = has && rs.length > 0 && (e.getDynamicProperty("ia:bd") === true || (tm > 12600 && tm < 23400)),
    M2 = rmx(s),
    dn = mv(M2, v3(0, -1, 0)),
    q = LMP[s.k] || [1, 16],
    h = null,
    len = 48;
  if (dn.y > -0.35) on = false;
  if (on) {
    var o = ad(e.location, mv(M2, v3(0, q[0] / 16, q[1] / 16)));
    try {
      h = e.dimension.getBlockFromRay(o, dn, { maxDistance: 48, includeLiquidBlocks: true });
    } catch (x) { }
    if (h) {
      len = Math.max(0.5, (o.y - h.block.location.y - 1) / -dn.y);
      var g = ad(o, sc(dn, len));
      var m = new MolangVariableMap();
      m.setFloat("variable.r", R);
      m.setFloat("variable.i", I);
      spt(e.dimension, "ia:light_pool", v3(g.x, g.y + 0.06, g.z), m);
      if (!s.slp || ln(ad(s.slp, sc(g, -1))) > 1 || s.sli != I + R) {
        var old = s.slk,
          n = Math.round(6 + 9 * I),
          a = [];
        unl(old);
        var pt = [[0, 0, n]];
        if (R > 3) for (var k = 0; k < 6; k++) pt.push([Math.cos(k * 1.047) * R * 0.6, Math.sin(k * 1.047) * R * 0.6, Math.max(1, n - 4)]);
        for (var t of pt) {
          var y = lit(e.dimension, v3(g.x + t[0], Math.floor(g.y + 0.1), g.z + t[1]), t[2]);
          if (y) a.push(y);
        }
        s.slk = a;
        s.slp = g;
        s.sli = I + R;
      }
    }
  }
  if (!h && s.slk) slo(e.dimension, s);
  spp(e, s, "ia:beam", on ? I : has ? 0 : -1);
  if (on) {
    spp(e, s, "ia:beam_l", cl(len, 0.5, 48) + 0);
    spp(e, s, "ia:beam_r", R + 0);
  }
}
function gvl(v) {
  return v3(v.x * 0.97, v.y, v.z * 0.97);
}
function mvl(e, v) {
  var c = e.getVelocity();
  e.applyImpulse(v3(v.x - c.x, v.y - c.y, v.z - c.z));
}
function shc(p, k) {
  if (p.getGameMode() == GameMode.Creative) return true;
  var c = p.getComponent("minecraft:inventory").container;
  for (var i = 0; i < c.size; i++) {
    var it = c.getItem(i);
    if (it && it.typeId == k) {
      if (it.amount > 1) {
        it.amount--;
        c.setItem(i, it);
      } else c.setItem(i);
      return true;
    }
  }
  return false;
}
function flf(p) {
  if (!shc(p, "minecraft:gunpowder")) return say(p, { translate: "ia.fl.ammo" });
  var d = p.getViewDirection(),
    r = rdo(p),
    v = r && isA(r) ? sv(gs(r)) : v3(0, 0, 0),
    l = ad(p.getHeadLocation(), sc(d, 1.5)),
    e;
  try {
    e = p.dimension.spawnEntity("ia:flare", l);
  } catch (x) {
    return;
  }
  p.dimension.playSound("firework.launch", l, { volume: 1.5, pitch: 0.8 });
  FLR.push({ e: e, l: l, v: ad(sc(d, 1.4), v), t: 0, k: [], g: null });
}
function tfl() {
  if (T % 100 == 0) {
    var z0 = w.getDynamicProperty("ia:fk");
    if (z0 && !FLR.length) {
      unl(JSON.parse(z0));
      w.setDynamicProperty("ia:fk", undefined);
    }
    for (var dn of ["overworld", "nether", "the_end"])
      for (var o of w.getDimension(dn).getEntities({ families: ["ia_flare"] }))
        if (!FLR.some(function (f) { return f.e.id == o.id; })) o.remove();
  }
  for (var i = FLR.length - 1; i >= 0; i--) {
    var f = FLR[i];
    if (!f.e.isValid || ++f.t > 1100) {
      unl(f.k);
      if (f.e.isValid) f.e.remove();
      FLR.splice(i, 1);
      if (!FLR.length) w.setDynamicProperty("ia:fk", undefined);
      continue;
    }
    var dm = f.e.dimension;
    if (!f.r) {
      f.v = v3(f.v.x * 0.96, f.v.y > 0 ? f.v.y - 0.045 : Math.max(f.v.y - 0.01, -0.07), f.v.z * 0.96);
      var nx = ad(f.l, f.v),
        b = gbl(dm, nx);
      if (b && !b.isAir && b.typeId.indexOf("light_block") < 0 && !pas(b.typeId)) f.r = true;
      else {
        f.l = nx;
        f.e.teleport(nx);
      }
    }
    if (f.t % 2 == 0) {
      spt(dm, "ia:flare_glow", f.l);
      if (f.t % 6 == 0) dsm2(dm, v3(f.l.x, f.l.y + 0.4, f.l.z), 16747136, 0.25, 5);
    }
    if (f.t % 10 == 0 && (!f.g || ln(ad(f.g, sc(f.l, -1))) > 2.5)) {
      f.g = f.l;
      unl(f.k);
      f.k = [];
      for (var q of [[0, 0], [9, 0], [-9, 0], [0, 9], [0, -9], [7, 7], [-7, -7], [7, -7], [-7, 7]]) {
        var h = null;
        try {
          h = dm.getBlockFromRay(v3(f.l.x + q[0], f.l.y, f.l.z + q[1]), v3(0, -1, 0), { maxDistance: 64, includeLiquidBlocks: true });
        } catch (x) { }
        if (h) {
          var a = lit(dm, v3(h.block.location.x, h.block.location.y + 1, h.block.location.z), 14);
          if (a) f.k.push(a);
        }
      }
      var c0 = lit(dm, f.l, 15);
      if (c0) f.k.push(c0);
      w.setDynamicProperty("ia:fk", JSON.stringify([].concat.apply([], FLR.map(function (z) { return z.k; }))));
    }
  }
}
function crm(p, e) {
  var s = gs(e),
    c = inv(e),
    ix = [],
    f = new ModalFormData();
  if (!c) return;
  for (var i of s.d.slots.inventory || []) if (i < c.size && c.getItem(i)) ix.push(i);
  if (!ix.length) return say(p, { translate: "ia.cr.empty" });
  if (blk(p, e)) return lkm(p, e);
  ix = ix.slice(0, 40);
  f.title({ translate: "ia.cr.title" });
  for (var j of ix) {
    var t = c.getItem(j);
    f.toggle({ rawtext: [{ translate: t.localizationKey }, { text: " x" + t.amount }] }, { defaultValue: false });
  }
  var was = ix.map(function (j) { return c.getItem(j).typeId; });
  shw(f, p, function (r) {
    if (r.canceled || !r.formValues || !e.isValid || !p.isValid || (rdo(p) || {}).id != e.id) return;
    var g = ix.filter(function (j, n) {
      var y = c.getItem(j);
      return r.formValues[n] && y && y.typeId == was[n];
    }).slice(0, 9);
    if (!g.length) return;
    var l = e.location,
      x;
    try {
      x = e.dimension.spawnEntity("ia:crate", v3(l.x, l.y - 1.6, l.z));
    } catch (z) {
      return;
    }
    var xc = x.getComponent("minecraft:inventory").container;
    if (!shc(p, "ia:cargo_crate")) return x.remove();
    g.forEach(function (j, n) {
      xc.setItem(n, c.getItem(j));
      c.setItem(j);
    });
    var v = sv(s);
    CRL.push({ e: x, v: v3(v.x * 0.8, -0.1, v.z * 0.8), t: 0 });
    e.dimension.playSound("armor.equip_leather", l, { volume: 1.5 });
    say(p, { translate: "ia.cr.dropped" });
  });
}
function tcr() {
  if (T % 40 == 0)
    for (var dn of ["overworld", "nether", "the_end"])
      for (var o of w.getDimension(dn).getEntities({ families: ["ia_crate"] }))
        if (o.getProperty("ia:canopy") && !CRL.some(function (f) { return f.e.id == o.id; })) CRL.push({ e: o, v: v3(0, -0.12, 0), t: 9 });
  for (var i = CRL.length - 1; i >= 0; i--) {
    var c = CRL[i];
    if (!c.e.isValid) {
      CRL.splice(i, 1);
      continue;
    }
    c.t++;
    if (c.t > 8 && (c.e.isOnGround || c.e.isInWater)) {
      c.e.setProperty("ia:canopy", false);
      c.e.triggerEvent("ia:land");
      c.e.dimension.playSound("armor.equip_leather", c.e.location);
      CRL.splice(i, 1);
      continue;
    }
    c.v = v3(c.v.x * 0.96, Math.max(c.v.y - 0.01, -0.13), c.v.z * 0.96);
    mvl(c.e, c.v);
  }
}
function crb(x) {
  var c = x.getComponent("minecraft:inventory").container,
    l = x.location;
  for (var i = 0; i < c.size; i++) {
    var y = c.getItem(i);
    if (y) {
      c.setItem(i);
      x.dimension.spawnItem(y, l);
    }
  }
  x.dimension.spawnItem(new IS("ia:cargo_crate", 1), l);
  x.dimension.playSound("dig.wood", l);
  x.remove();
}
function cds(e, s) {
  if (!s.cdo) return;
  if (!hs2(s, "duster") || !rdr(e).length) {
    s.cdo = false;
    return;
  }
  var v = sv(s);
  if (T % 4 || e.isOnGround || Math.hypot(v.x, v.z) < 0.05) return;
  var h = agl(e, 14);
  if (h > 13) return;
  var a = Math.atan2(v.z, v.x) + Math.PI / 2,
    l = e.location,
    n = 0;
  for (var i = -3; i <= 3; i++) {
    var x = l.x + Math.cos(a) * i,
      z = l.z + Math.sin(a) * i;
    if (i % 3 == 0) dsm2(e.dimension, v3(x, l.y - 0.5, z), 15263976, 0.3, 1.5);
    for (var y = 0; y < 15; y++) {
      var b = gbl(e.dimension, v3(x, l.y - y, z));
      if (!b || b.isAir) continue;
      if (CRP.test(b.typeId)) {
        var g = b.permutation.getState("growth");
        if (typeof g == "number" && g < 7) {
          if (s.cdn > 0) s.cdn--;
          else if (tkc(e, s, "minecraft:bone_meal", 1)) s.cdn = 5;
          else {
            s.cdo = false;
            for (var p of rdr(e)) if (isP(p)) say(p, { translate: "ia.cd.empty" });
            return;
          }
          b.setPermutation(b.permutation.withState("growth", Math.min(7, g + 2 + Math.floor(Math.random() * 2))));
          if (n++ < 3) spt(e.dimension, "minecraft:crop_growth_emitter", v3(b.location.x + 0.5, b.location.y + 0.5, b.location.z + 0.5));
        }
      }
      if (!pas(b.typeId)) break;
    }
  }
}
function sms(e, s) {
  if (!hs2(s, "smokes") || !rdr(e).length) return;
  if (s.smc === undefined) s.smc = e.getDynamicProperty("ia:sc") ?? -1;
  if (s.smc < 0 || T % 2) return;
  var o = ad(e.location, mv(rmx(s), v3(0, 0.6, -s.d.size[0] * 0.8 - 1)));
  dsm2(e.dimension, o, DC[DCN[s.smc]], 0.9, 22);
}
function frs(e, s) {
  if (T % 20) return;
  if (s.fr === undefined) {
    s.fr = e.getProperty("ia:frost") || 0;
    s.frt = 0;
  }
  var sp = ln(sv(s)),
    pk = sp < 0.05 && (e.isOnGround || e.isInWater),
    o = s.fr;
  if (pk) {
    if (++s.frt % 10 == 0) {
      var b = "";
      try {
        b = bid(e.dimension.getBiome(e.location));
      } catch (x) { }
      var g = /ice|frozen|snow|cold|^grove|jagged/.test(b) ? 4 : /desert|mesa/.test(b) ? -4 : 0;
      s.fr += Math.sign(g - s.fr);
    }
  } else {
    if (s.frt && e.isOnGround === false) s.frt = 0;
    if (sp > 0.35 && s.fr && T % 40 == 0) {
      for (var i = 0; i < 14; i++)
        spt(e.dimension, s.fr > 0 ? "minecraft:snowflake_particle" : "minecraft:falling_dust_sand_particle", ad(e.location, v3((Math.random() - 0.5) * 5, Math.random() * 1.5, (Math.random() - 0.5) * 5)));
      s.fr -= Math.sign(s.fr);
    }
  }
  if (s.fr != o) e.setProperty("ia:frost", s.fr);
}
function cmg() {
  try {
    return JSON.parse(w.getDynamicProperty("ia:camps") || "[]");
  } catch (x) {
    return [];
  }
}
function cmf(id) {
  return cmg().find(function (c) { return c.a == id; });
}
function cmr(c) {
  var dm = w.getDimension(c.d);
  for (var o of [[1, 0, "bed"], [0, 0, "bed"], [0, 2, "campfire"]]) {
    var b = gbl(dm, v3(c.x + o[0], c.y, c.z + o[1]));
    if (b && b.typeId == "minecraft:" + o[2]) b.setType("minecraft:air");
  }
  w.setDynamicProperty("ia:camps", JSON.stringify(cmg().filter(function (x) { return x.a != c.a; })));
}
function cmu(p, e) {
  var s = gs(e),
    c = cmf(e.id),
    dm = e.dimension,
    l = e.location;
  if (c) {
    cmr(c);
    return say(p, { translate: "ia.cm.packed" });
  }
  if (dm.id != "minecraft:overworld" || !e.isOnGround || ln(sv(s)) > 0.05) return say(p, { translate: "ia.cm.where" });
  for (var r = Math.ceil(s.d.size[0]) + 2; r < 10; r++)
    for (var k = 0; k < 16; k++)
      for (var dy = 1; dy > -3; dy--) {
        var x = Math.floor(l.x + Math.cos(k * 0.393) * r),
          y = Math.floor(l.y) + dy,
          z = Math.floor(l.z + Math.sin(k * 0.393) * r),
          ok = true;
        for (var i = 0; i < 2 && ok; i++)
          for (var j = 0; j < 3 && ok; j++) {
            var a = gbl(dm, v3(x + i, y, z + j)),
              u = gbl(dm, v3(x + i, y + 1, z + j)),
              f = gbl(dm, v3(x + i, y - 1, z + j));
            ok = !!a && !!u && !!f && a.isAir && u.isAir && !f.isAir && !f.isLiquid && !pas(f.typeId);
          }
        if (!ok) continue;
        gbl(dm, v3(x + 1, y, z)).setPermutation(BlockPermutation.resolve("minecraft:bed", { direction: 3, head_piece_bit: true }));
        gbl(dm, v3(x, y, z)).setPermutation(BlockPermutation.resolve("minecraft:bed", { direction: 3, head_piece_bit: false }));
        gbl(dm, v3(x, y, z + 2)).setType("minecraft:campfire");
        w.setDynamicProperty("ia:camps", JSON.stringify(cmg().concat([{ a: e.id, d: dm.id, x: x, y: y, z: z }])));
        dm.playSound("dig.wool", v3(x, y, z));
        return say(p, { translate: "ia.cm.pitched" });
      }
  say(p, { translate: "ia.cm.where" });
}
function cpo(e, s) {
  var c = inv(e);
  for (var i of s.d.slots.upgrade || []) {
    var it = c && c.getItem(i);
    if (it && it.typeId == "ia:emergency_canopy") c.setItem(i);
  }
  s.u.canopy = 1;
  s.cp = 1;
  s.dv = 0;
  s.bku = 0;
  s.hld = 0;
  s.mv = null;
  s.hp = Math.max(s.hp, 0.05);
  e.setDynamicProperty("ia:hp", s.hp);
  e.setDynamicProperty("ia:cp", true);
  try {
    e.extinguishFire();
  } catch (x) { }
  e.dimension.playSound("armor.equip_leather", e.location, { volume: 3, pitch: 0.6 });
  for (var p of rdr(e)) if (isP(p)) say(p, { rawtext: [{ text: "§a§l" }, { translate: "ia.cp.open" }] });
}
function cpt(e, s) {
  if (s.cp === undefined) s.cp = e.getDynamicProperty("ia:cp") ? 1 : 0;
  if (!s.cp) return;
  s.cp++;
  if (s.cp > 6 && (e.isOnGround || e.isInWater)) {
    s.cp = 0;
    e.setDynamicProperty("ia:cp", undefined);
    if (s.cpe && s.cpe.isValid) s.cpe.remove();
    s.cpe = null;
    return;
  }
  s.tg = 0;
  s.stl = 0;
  s.bo = 0;
  s.pit *= 0.8;
  s.rol = Math.sin(T * 0.06) * 4;
  s.vx *= 0.95;
  s.vz *= 0.95;
  s.vy = Math.max(-0.16, Math.min(s.vy, 0.1) - 0.03);
  mvl(e, v3(s.vx, s.vy, s.vz));
  var t = v3(e.location.x, e.location.y + s.d.size[1] + 1, e.location.z);
  if (!s.cpe || !s.cpe.isValid)
    try {
      s.cpe = e.dimension.spawnEntity("ia:canopy", t);
      CNP.push(s.cpe.id);
    } catch (x) { }
  else s.cpe.teleport(t);
}
function lgd(p) {
  var o;
  try {
    o = JSON.parse(p.getDynamicProperty("ia:lb") || "{}");
  } catch (x) {
    o = {};
  }
  return Object.assign({ n: 0, d: 0, p: [], t: [], r: [] }, o);
}
function bnm(dm, l) {
  try {
    var b = bid(dm.getBiome(l)),
      x = APB.find(function (y) { return y[1].test(b); });
    return x ? x[0] : b.replace(/_/g, " ");
  } catch (z) {
    return "";
  }
}
function bnt(b) {
  return APB.some(function (y) { return y[0] == b; }) ? { translate: "ia.biome." + b } : { text: b || "?" };
}
function lge(p, q, g) {
  q.lg = null;
  if (g.d < 30) return;
  var o = lgd(p),
    l = p.location,
    dy = w.getDay();
  o.n++;
  o.d = Math.round(o.d + g.d);
  var b = bnm(p.dimension, l);
  if (!o.p.some(function (x) { return x[4] == p.dimension.id.slice(10) && Math.hypot(x[1] - l.x, x[2] - l.z) < 64; }))
    o.p.push([b, Math.round(l.x), Math.round(l.z), dy, p.dimension.id.slice(10)]);
  if (o.p.length > 40) o.p.shift();
  o.t.push([Math.round(g.d), Math.round((T - g.t) / 20), g.k, g.b, b, dy]);
  o.t.sort(function (x, y) { return y[0] - x[0]; });
  o.t = o.t.slice(0, 8);
  if (g.r > 0.45) {
    o.r.push([Math.round(g.r * 20), g.k, Math.round(l.x), Math.round(l.z), dy]);
    if (o.r.length > 12) o.r.shift();
  }
  p.setDynamicProperty("ia:lb", JSON.stringify(o));
}
function lgt(p, q, r) {
  var s = r && isA(r) ? gs(r) : null,
    g = q.lg;
  if (!s || rdr(r)[0]?.id != p.id) {
    if (g) lge(p, q, g);
    return;
  }
  var l = r.location,
    og = r.isOnGround || r.isInWater;
  if (!g) {
    if (!og) {
      q.lga = (q.lga || 0) + 1;
      if (q.lga > 8) q.lg = { d: 0, t: T, k: s.k, b: bnm(r.dimension, l), x: l.x, z: l.z, r: 0, vy: 0, o: 0 };
    } else q.lga = 0;
    return;
  }
  var dd = Math.hypot(l.x - g.x, l.z - g.z);
  if (dd < 60) g.d += dd;
  g.x = l.x;
  g.z = l.z;
  if (og) {
    if (!g.o) g.r = Math.max(g.r, -g.vy);
    if (++g.o > 12) {
      q.lga = 0;
      lge(p, q, g);
    }
  } else {
    g.o = 0;
    g.vy = g.y === undefined ? 0 : (l.y - g.y) / 5;
  }
  g.y = l.y;
}
function lgm(p, k) {
  var o = lgd(p),
    f = new ActionFormData(),
    b = [];
  function day(n) {
    return [{ text: " §8(" }, { translate: "ia.lb.day", with: [String(n)] }, { text: ")§r\n" }];
  }
  f.title({ translate: "item.ia:logbook" });
  if (!k) {
    b.push({ translate: "ia.lb.flights" }, { text: ": §2" + o.n + "§r\n" }, { translate: "ia.lb.total" }, { text: ": §2" + (o.d / 1000).toFixed(1) + " km" });
    f.button({ translate: "ia.lb.places" });
    f.button({ translate: "ia.lb.trips" });
    f.button({ translate: "ia.lb.rough" });
  } else {
    if (k == 1) for (var a of o.p.slice().reverse()) b.push({ text: "§6" }, bnt(a[0]), { text: "§r  " + a[1] + ", " + a[2] }, ...day(a[3]));
    if (k == 2) for (var t of o.t) b.push({ text: "§2" + t[0] + " m§r  " + Math.floor(t[1] / 60) + ":" + String(t[1] % 60).padStart(2, "0") + "  " }, { translate: "entity.ia:" + t[2] + ".name" }, { text: "\n  §7" }, bnt(t[3]), { text: " > " }, bnt(t[4]), ...day(t[5]));
    if (k == 3) for (var r of o.r.slice().reverse()) b.push({ text: "§c" + r[0] + " m/s§r  " }, { translate: "entity.ia:" + r[1] + ".name" }, { text: "  " + r[2] + ", " + r[3] }, ...day(r[4]));
    if (!b.length) b.push({ translate: "ia.lb.none" });
    f.button({ translate: "ia.lb.back" });
  }
  f.body({ rawtext: b });
  shw(f, p, function (z) {
    if (z.canceled || z.selection === undefined) return;
    lgm(p, k ? 0 : z.selection + 1);
  });
}
function gsl(p, k) {
  try {
    var x = p.getComponent("minecraft:equippable").getEquipment(EquipmentSlot[k]);
    return !!x && x.typeId == PGR[k];
  } catch (y) {
    return false;
  }
}
function dmg(p, n, c, m) {
  var h = p.getComponent("minecraft:health");
  if (h && h.currentValue > m) p.applyDamage(n, { cause: c });
}
function alt(p, q, r) {
  if (T % 20) return;
  var a = r && (isA(r) || r.typeId == "ia:parachute" || r.typeId == "ia:walker"),
    s = r && isA(r) ? gs(r) : null,
    gm = p.getGameMode(),
    c = 0,
    o = true;
  if (a && gc().highAltitude && p.dimension.id == "minecraft:overworld" && gm != GameMode.Creative && gm != GameMode.Spectator) {
    var n = 0;
    for (var k in PGR) if (gsl(p, k)) n++;
    c = hs2(s, "heater") ? 0 : cl((p.location.y - 170) / 60, 0, 1) * (1 - n / 4);
    o = p.location.y < 215 || gsl(p, "Head");
  }
  if (q.o2 === undefined) q.o2 = 1;
  if (!c && o && !q.cd && q.o2 == 1) return;
  q.cd = cl((q.cd || 0) + cl(c - (q.cd || 0), -0.15, 0.07), 0, 1);
  if (q.cd < 0.001) q.cd = 0;
  q.o2 = cl(q.o2 + (o ? 0.2 : -0.05), 0, 1);
  var lv = !a ? 0 : q.cd > 0.6 ? 2 : q.cd > 0.2 ? 1 : 0;
  if (lv != (q.cv || 0) && !q.sc) {
    q.cv = lv;
    if (a) sco2(p, lv ? COLD[lv - 1] : RIDE);
  }
  if (q.cd > 0.9 && T % 80 == 0) dmg(p, 1, EDC.freezing, 4);
  if (q.o2 <= 0 && T % 40 == 0) dmg(p, 1, EDC.suffocation, 2);
  if (q.o2 < 0.6 && !o && T % 60 == 0) say(p, { rawtext: [{ text: q.o2 < 0.25 ? "§c" : "§e" }, { translate: "ia.al.o2" }, { text: " " + Math.round(q.o2 * 100) + "%" }] });
  else if (q.cd > 0.6 && c > 0.5 && T % 200 == 0) say(p, { rawtext: [{ text: "§b" }, { translate: "ia.al.cold" }] });
}
function wku(p, e) {
  var s = gs(e),
    d = DCK[s.k],
    rr = e.getComponent("minecraft:rideable");
  if (!d || !rr || (rdr(e)[0] || {}).id == p.id) return;
  var x;
  try {
    x = e.dimension.spawnEntity("ia:walker", ad(e.location, mv(rmx(s), v3(0, d[0], (d[2] + d[3]) / 2))));
  } catch (z) {
    return;
  }
  rr.ejectRider(p);
  if (!x.getComponent("minecraft:rideable").addRider(p)) {
    x.remove();
    rr.addRider(p);
    return;
  }
  WLK.push({ e: x, a: e.id, p: p.id, x: 0, z: (d[2] + d[3]) / 2, o: 0, m: false });
  p.inputPermissions.setPermissionCategory(IPC.Dismount, true);
  p.playAnimation("animation.ia.rider.stand", { blendOutTime: 0.2, stopExpression: "!q.is_riding", controller: "ia_walk" });
  say(p, { translate: "ia.ww.how" });
}
function twk() {
  if (T % 40 == 0)
    for (var dn of ["overworld", "nether", "the_end"])
      for (var o of w.getDimension(dn).getEntities({ families: ["ia_walker"] }))
        if (!WLK.some(function (f) { return f.e.id == o.id; })) o.remove();
  for (var i = WLK.length - 1; i >= 0; i--) {
    var k = WLK[i],
      e = w.getEntity(k.a),
      p = w.getEntity(k.p);
    if (!k.e.isValid || !e || !e.isValid || !p || !p.isValid) {
      if (k.e.isValid) k.e.remove();
      WLK.splice(i, 1);
      continue;
    }
    var s = gs(e),
      d = DCK[s.k],
      on = (rdo(p) || {}).id == k.e.id;
    if (!on) {
      k.e.remove();
      WLK.splice(i, 1);
      var rr = e.getComponent("minecraft:rideable");
      if (rr && !k.f) rr.addRider(p);
      continue;
    }
    var m = { x: 0, y: 0 };
    try {
      m = p.inputInfo.getMovementVector();
    } catch (z) { }
    var a = rd(p.getRotation().y - s.yaw),
      dx = m.x * Math.cos(a) - m.y * Math.sin(a),
      dz = m.y * Math.cos(a) + m.x * Math.sin(a),
      nx = k.x + dx * 0.11,
      nz = k.z + dz * 0.11,
      ed = Math.abs(nx) > d[1] || nz < d[2] || nz > d[3];
    k.o = ed ? k.o + 1 : 0;
    k.x = cl(nx, -d[1], d[1]);
    k.z = cl(nz, d[2], d[3]);
    if (k.o > 14 || Math.abs(s.rol) > 100) {
      k.f = true;
      k.e.getComponent("minecraft:rideable").ejectRider(p);
      if (hs2(s, "parachutes")) sy.run(pcs.bind(null, p));
      k.e.remove();
      WLK.splice(i, 1);
      continue;
    }
    var mo = Math.abs(m.x) + Math.abs(m.y) > 0.1;
    if (mo != k.m) {
      k.m = mo;
      p.playAnimation("animation.ia.rider." + (mo ? "walk" : "stand"), { blendOutTime: 0.2, stopExpression: "!q.is_riding", controller: "ia_walk" });
    }
    k.e.teleport(ad(ad(e.location, mv(rmx(s), v3(k.x, d[0], k.z))), sv(s)));
  }
}
function tld(e, s) {
  if (!s.ldo) return;
  if (!hs2(s, "ladder") || !rdr(e).length) {
    s.ldo = false;
    if (s.lde && s.lde.isValid) s.lde.remove();
    s.lde = null;
    return;
  }
  var t = v3(e.location.x, e.location.y - 8, e.location.z);
  if (!s.lde || !s.lde.isValid) {
    try {
      s.lde = e.dimension.spawnEntity("ia:ladder", t);
      LAD.push(s.lde.id);
      s.ldt = 0;
    } catch (x) { }
    return;
  }
  s.lde.teleport(t);
  var r = s.lde.getComponent("minecraft:rideable"),
    p = r && r.getRiders()[0];
  if (!p) {
    s.ldt = 0;
    return;
  }
  if (++s.ldt < 40) return;
  var rr = e.getComponent("minecraft:rideable");
  if (rr && rr.getRiders().length < s.d.passengers.length) {
    r.ejectRider(p);
    rr.addRider(p);
    s.ldt = 0;
    e.dimension.playSound("step.ladder", e.location);
  }
}
function snb(e, s) {
  var v = sv(s),
    sp = ln(v);
  if (s.bo > (s.bpr || 0) + 5) {
    s.bch = T - (s.blt || -999) < 160 ? (s.bch || 1) + 1 : 1;
    s.blt = T;
  }
  s.bpr = s.bo;
  if (s.bch < 2 || s.bo <= 0 || sp < 1.1 || v.y / sp > -0.42 || T - (s.snt || -999) < 200) return;
  s.snt = T;
  s.bch = 0;
  var M2 = rmx(s),
    c = ad(e.location, mv(M2, v3(0, 0.8, 1.5)));
  for (var i = 0; i < 48; i++) {
    var a = (i / 48) * 6.2832,
      m = new MolangVariableMap();
    m.setVector3("variable.dir", mv(M2, v3(Math.cos(a), Math.sin(a), 0)));
    spt(e.dimension, "ia:sonic", c, m);
  }
  e.dimension.playSound("random.explode", c, { volume: 4, pitch: 1.7 });
  for (var p of rdr(e))
    if (isP(p)) {
      p.camera.addShake({ intensity: 0.6, duration: 0.5 });
      say(p, { rawtext: [{ text: "§f§l" }, { translate: "ia.sb.boom" }] });
    }
}
function fws(e, s) {
  if (!s.fwo) return;
  if (!hs2(s, "fireworks") || !rdr(e).length) {
    s.fwo = 0;
    return;
  }
  if (T % 16) return;
  if (!tkc(e, s, "minecraft:firework_rocket", 1)) {
    s.fwo = 0;
    for (var p of rdr(e)) if (isP(p)) say(p, { translate: "ia.fw.empty" });
    return;
  }
  var k = Math.floor(T / 16),
    M2 = rmx(s),
    V = sv(s),
    n = s.fwo == 3 ? 2 : 1,
    c = DC[DCN[(k * 5) % 15]];
  for (var j = 0; j < n; j++)
    for (var d of [-1, 1]) {
      if (s.fwo == 2 && (k % 2 ? 1 : -1) != d) continue;
      FWK.push({ dm: e.dimension, l: ad(e.location, mv(M2, v3(d * 2, 0.8, 0))), v: ad(V, mv(M2, v3(d * (0.7 + j * 0.35), 0.45 + 0.25 * j, -0.1))), t: 0, c: c });
    }
  e.dimension.playSound("firework.launch", e.location, { volume: 1.5 });
}
function tfw() {
  for (var i = FWK.length - 1; i >= 0; i--) {
    var f = FWK[i];
    f.t++;
    f.l = ad(f.l, f.v);
    f.v = v3(f.v.x * 0.97, f.v.y - 0.008, f.v.z * 0.97);
    if (f.t < 24) {
      spt(f.dm, "minecraft:basic_flame_particle", f.l);
      continue;
    }
    spt(f.dm, "ia:burst", f.l, cmp(f.c));
    try {
      f.dm.playSound(i % 2 ? "firework.blast" : "firework.large_blast", f.l, { volume: 5 });
    } catch (x) { }
    FWK.splice(i, 1);
  }
}
function tgx(e, s) {
  cpt(e, s);
  if (!e.isValid) return;
  tld(e, s);
  cds(e, s);
  sms(e, s);
  frs(e, s);
  if (T % 2 == 0) snb(e, s);
  fws(e, s);
  if (T % 20 == 0) {
    var c = cmf(e.id);
    if (c && (c.d != e.dimension.id || ln(ad(v3(c.x, c.y, c.z), sc(e.location, -1))) > 32)) cmr(c);
  }
}
function tgy() {
  tfl();
  tcr();
  twk();
  tfw();
  if (T % 40 == 0) {
    var ok = {};
    for (var id of Array.from(L)) {
      var e = w.getEntity(id),
        s = e && e.isValid ? gs(e) : null;
      if (s && s.cpe && s.cpe.isValid) ok[s.cpe.id] = 1;
      if (s && s.lde && s.lde.isValid) ok[s.lde.id] = 1;
    }
    for (var dn of ["overworld", "nether", "the_end"])
      for (var f of ["ia_canopy", "ia_ladder"])
        for (var o of w.getDimension(dn).getEntities({ families: [f] })) if (!ok[o.id]) o.remove();
  }
}
function ghz(p, e) {
  var s = gs(e),
    me = (rdr(e)[0] || {}).id == p.id;
  return hs2(s, "smokes") || hs2(s, "duster") || hs2(s, "camp") || hs2(s, "canopy") || hs2(s, "searchlight") || hs2(s, "ladder") || hs2(s, "fireworks") || (!me && !!DCK[s.k]);
}
function gem(p, e) {
  if (!e || !e.isValid) return;
  var s = gs(e),
    me = (rdr(e)[0] || {}).id == p.id,
    f = new ActionFormData(),
    a = [];
  f.title({ translate: "ia.gr.title" });
  f.body({ text: "" });
  function bt(k, t, v) {
    f.button({ rawtext: [{ translate: t }].concat(v ? [{ text: ": §2" }, v] : []) });
    a.push(k);
  }
  function oo(x) {
    return { translate: x ? "ia.gr.on" : "ia.gr.off" };
  }
  if (me && hs2(s, "canopy") && !e.isOnGround) bt("cp", "ia.cp.pull");
  if (me && hs2(s, "smokes")) bt("sm", "item.ia:smoke_canister", s.smc >= 0 ? dcn(DCN[s.smc]) : oo(0));
  if (me && hs2(s, "duster")) bt("cd", "item.ia:crop_duster", oo(s.cdo));
  if (me && hs2(s, "searchlight")) bt("sl", "item.ia:searchlight");
  if (me && hs2(s, "ladder")) bt("ld", "item.ia:rope_ladder", oo(s.ldo));
  if (me && hs2(s, "fireworks")) bt("fw", "item.ia:firework_rack", oo(s.fwo));
  if (!me && DCK[s.k] && !e.isOnGround) bt("ww", "ia.ww.go");
  if (hs2(s, "camp")) bt("cm", cmf(e.id) ? "ia.cm.pack" : "ia.cm.pitch");
  bt("x", "ia.panel.close");
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined || !e.isValid || (rdo(p) || {}).id != e.id) return;
    var x = a[r.selection];
    if (x == "cp") {
      if (hs2(s, "canopy") && !e.isOnGround && !s.cp) cpo(e, s);
    } else if (x == "cd") {
      s.cdo = !s.cdo;
      s.cdn = s.cdn || 0;
      say(p, { rawtext: [{ translate: "item.ia:crop_duster" }, { text: ": §2" }, oo(s.cdo)] });
    } else if (x == "ld") {
      s.ldo = !s.ldo;
      if (!s.ldo && s.lde && s.lde.isValid) s.lde.remove();
    } else if (x == "ww") wku(p, e);
    else if (x == "cm") cmu(p, e);
    else if (x == "sm") smf(p, e, s);
    else if (x == "sl") slf(p, e, s);
    else if (x == "fw") {
      if (s.fwo) s.fwo = 0;
      else fwf(p, e, s);
    }
  });
}
function smf(p, e, s) {
  var f = new ActionFormData();
  f.title({ translate: "item.ia:smoke_canister" });
  f.button({ translate: "ia.gr.off" });
  for (var k of DCN) f.button(dcn(k));
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined || !e.isValid) return;
    s.smc = r.selection - 1;
    e.setDynamicProperty("ia:sc", s.smc);
  });
}
function fwf(p, e, s) {
  var f = new ActionFormData();
  f.title({ translate: "item.ia:firework_rack" });
  for (var k of ["ia.fw.pairs", "ia.fw.alt", "ia.fw.fan"]) f.button({ translate: k });
  shw(f, p, function (r) {
    if (!r.canceled && r.selection !== undefined && e.isValid) s.fwo = r.selection + 1;
  });
}
function slf(p, e, s) {
  var f = new ModalFormData();
  f.title({ translate: "item.ia:searchlight" });
  f.slider({ translate: "ia.sl.power" }, 5, 100, { valueStep: 5, defaultValue: +(e.getDynamicProperty("ia:bi") ?? 80) });
  f.slider({ translate: "ia.sl.radius" }, 2, 14, { valueStep: 1, defaultValue: +(e.getDynamicProperty("ia:br") ?? 5) });
  f.toggle({ translate: "ia.sl.day" }, { defaultValue: e.getDynamicProperty("ia:bd") === true });
  shw(f, p, function (r) {
    if (r.canceled || !r.formValues || !e.isValid) return;
    e.setDynamicProperty("ia:bi", cl(+r.formValues[0], 5, 100));
    e.setDynamicProperty("ia:br", cl(+r.formValues[1], 2, 14));
    e.setDynamicProperty("ia:bd", !!r.formValues[2]);
  });
}
function sfb(e, s) {
  var r = s.sr,
    on = !!r && !!r.m && !!r.t && !BGM[r.t] && rdr(e).some(isP),
    l = e.location,
    v = sv(s);
  for (var p of w.getAllPlayers()) {
    var q = pst(p),
      f = q.sf,
      inr = (rdo(p) || {}).id == e.id;
    if (f && f.e != e.id) continue;
    var d = p.dimension.id == e.dimension.id ? ln(ad(l, sc(p.location, -1))) : 999;
    if (f && (!on || inr || f.t != r.t || d > 60 || ln(ad(f.l, sc(l, -1))) > 44)) {
      p.runCommand("stopsound @s " + f.t);
      q.sf = null;
      f = null;
    }
    if (on && !f && !inr && d < 48) {
      var sp = ln(v),
        c = l;
      if (sp > 0.1) {
        var to = ad(p.location, sc(l, -1)),
          a = dt(to, v) / (sp * sp);
        if (a < 0) continue;
        c = ad(l, sc(v, a));
      }
      p.playSound(r.t, { location: c, volume: 2 * (svl(p) / 100) });
      q.sf = { e: e.id, t: r.t, l: c };
    }
  }
}
function ptk(p) {
  var q = pst(p),
    r = rdo(p);
  if (T % 5 == 0) tsp(p, q, r);
  if (T % 5 == 0) lgt(p, q, r);
  alt(p, q, r);
  if (T % 10 == 0) {
    var hf = hnd(p);
    if (hf && hf.typeId == "ia:aircraft_finder") fnd(p, hf);
    else if (q.wpt) wpr(p);
  }
  if (r && isA(r)) {
    var s = gs(r);
    if (q.rid != r.id) {
      q.rid = r.id;
      q.at = 0;
      p.setDynamicProperty("ia:cs", true);
      sco2(p, RIDE);
      p.inputPermissions.setPermissionCategory(IPC.Dismount, true);
      if (pcm(p)) {
        p.camera.setCamera("minecraft:third_person");
        q.cam = true;
      }
      say(p, {
        translate:
          (s.d.cls == "airplane"
            ? "ia.controls.airplane"
            : s.d.cls == "gyrodyne"
              ? "ia.controls.gyrodyne"
              : "ia.controls.rotorcraft") + (tch(p) ? ".touch" : ""),
      });
    }
    q.at++;
    q.pch = s.u.parachutes > 1.5;
    var z = scp(r, s, p);
    if (z && !q.sc) {
      q.sc = true;
      q.fov = 0;
      p.camera.setCamera("minecraft:first_person");
      p.camera.setFov({ fov: 30 });
      p.dimension.playSound("item.spyglass.use", p.location);
      sco2(p, SCOPE);
    } else if (!z && q.sc) {
      q.sc = false;
      p.camera.clear();
      p.runCommand("camera @s fov_clear");
      sco2(p, RIDE);
      p.dimension.playSound("item.spyglass.stop_using", p.location);
      if (q.cam) p.camera.setCamera("minecraft:third_person");
    }
    if (z && T % 20 == 0) sco2(p, SCOPE);
    if (!z && T % 3 == 0) fov(p, q, r, s);
    if (jfi(p)) wus(p);
    if (T % 2 == 0) tla(r, s, p, q);
    if (T % 2 == 0 && q.at > 20 && (gc().autoFire || q.lk)) {
      var am = afm(r, s, p, gc().autoFire);
      if (gc().autoFire && hrc(r, s, p)) {
        var ra = rca(r, s, p);
        if (ra) {
          q.rcp = ra;
          q.rcT = T;
          am.rc = true;
        }
      }
      if (am.v || am.f || am.rc) {
        q.afu = T + 6;
        q.afm = am;
      }
    }
    if ((q.fu > T || q.fl) && q.at > 20) fir(r, s, p);
    else if (q.afu > T) {
      AF = q.afm;
      fir(r, s, p);
      AF = null;
    }
    if (T % 2 == 0) {
      if (ptl(p) || s.mv || s.hld) rtl(p, q, s);
      else rtx(p, q);
    }
    var r0 = rdr(r)[0];
    if (r0 && r0.id == p.id && T % 2 == 0 && q.mu < T) hud(r, s, p);
    else if (r0 && r0.id != p.id && T % 4 == 0 && q.mu < T) {
      var tl0 = rhl(r, s, p),
        rt0 = [];
      for (var i0 = 0; i0 < tl0.length; i0++) {
        if (i0) rt0.push({ text: "\n" });
        rt0.push(tl0[i0]);
      }
      p.onScreenDisplay.setActionBar({ rawtext: rt0 });
    }
  } else if (!r && p.isSneaking && T % 2 == 0) {
    for (var e of p.dimension.getEntities({
      families: ["ia_aircraft"],
      location: p.location,
      maxDistance: 12,
    })) {
      var s1 = gs(e);
      if (
        ln(ad(e.location, sc(p.location, -1))) <= s1.d.size[0] + 4 &&
        !rdr(e).length
      )
        s1.pk = T + 10;
    }
  }
  if (!(r && isA(r)) && q.rid) {
    q.lra = q.rid;
    q.lrt = T;
    q.rid = null;
    q.lk = null;
    q.lkc = null;
    q.lkt = 0;
    p.setDynamicProperty("ia:cs", undefined);
    q.tp = q.tr = undefined;
    var cj = q.pch && !p.isOnGround;
    q.pch = false;
    p.inputPermissions.setPermissionCategory(IPC.Dismount, true);
    if (cj) {
      spt(p.dimension, "minecraft:large_explosion", p.location);
      p.dimension.playSound("firework.launch", p.location, { volume: 1, pitch: 0.7 });
      say(p, { translate: "ia.chute.open" });
      pcs(p);
    }
    sco2(p, SCOFF);
    q.fl = false;
    if (q.sc || q.fov) p.runCommand("camera @s fov_clear");
    q.fov = 0;
    if (q.cam || q.sc) {
      p.camera.clear();
      q.cam = false;
      q.sc = false;
    }
  }
}

var SCOPE = "§s§c§o§p§e§r",
  SCOFF = "§n§o§s§c§r",
  RIDE = "§r§i§d§e§r";
function sco2(p, t) {
  try {
    p.onScreenDisplay.setTitle(t, {
      fadeInDuration: 0,
      stayDuration: t == SCOPE ? 30 : 1,
      fadeOutDuration: 0,
    });
  } catch (x) { }
}
function atg(n) {
  return n < 0 ? "m" + -n : "p" + n;
}
function rtl(p, q, s) {
  var a = Math.round(cl(wr(s.pc["ia:rx"] || 0), -180, 180) / 3) * 3,
    b = Math.round(cl(wr(s.pc["ia:rz"] || 0), -180, 180) / 2) * 2,
    o = { blendOutTime: 0.15, stopExpression: "!q.is_riding" };
  try {
    if (a !== q.tp || T % 40 == 0) {
      q.tp = a;
      o.controller = "ia_tilt_pitch";
      p.playAnimation("animation.ia.rider.pitch_" + atg(a), o);
    }
    if (b !== q.tr || T % 40 == 0) {
      q.tr = b;
      o.controller = "ia_tilt_roll";
      p.playAnimation("animation.ia.rider.roll_" + atg(b), o);
    }
  } catch (x) { }
}
function fov(p, q, e, s) {
  if (!pfx(p)) {
    if (q.fov) {
      q.fov = 0;
      p.runCommand("camera @s fov_clear");
    }
    return;
  }
  var c = gc(),
    f = cl((ln(vl(s)) * 20 - 4) / 20, 0, 1),
    v = Math.round(cl(c.flightFov + 22 * f + (s.bo > 0 ? 6 : 0), 30, 110));
  if (Math.abs(v - (q.fov || 0)) >= 1) {
    q.fov = v;
    try {
      p.camera.setFov({
        fov: v,
        easeOptions: { easeTime: 0.4, easeType: "OutSine" },
      });
    } catch (x) { }
  }
  if (T % 20 == 0 && (f > 0.55 || WX[e.dimension.id] == WeatherType.Thunder))
    try {
      p.camera.addShake({
        intensity: Math.min(0.12, 0.02 + Math.max(0, f - 0.55) * 0.15),
        duration: 1.05,
        type: "Rotational",
      });
    } catch (x) { }
}
function shw(f, p, cb) {
  f.show(p).then(function (r) {
    if (r.canceled && r.cancelationReason == "UserBusy") {
      sy.runTimeout(function () {
        if (p.isValid) shw(f, p, cb);
      }, 10);
      return;
    }
    cb(r);
  });
}
function nar(p) {
  var r0 = rdo(p);
  if (isA(r0)) return r0;
  var b = null,
    bd = 1e9;
  for (var e of p.dimension.getEntities({
    families: ["ia_aircraft"],
    location: p.location,
    maxDistance: 8,
  })) {
    var d = ln(ad(e.location, sc(p.location, -1)));
    if (d < bd) {
      bd = d;
      b = e;
    }
  }
  return b;
}
function pan(p, t) {
  var e = t && t.isValid ? t : nar(p);
  if (!e) {
    p.sendMessage({ translate: "ia.panel.no_aircraft" });
    return;
  }
  var s = gs(e),
    rs = rdr(e),
    me = rs.some(function (x) {
      return x.id == p.id;
    }),
    q = pst(p),
    f = new ActionFormData(),
    a = [],
    bd = [],
    lb = blk(p, e);
  if (lb && !me) {
    var lf = new ActionFormData();
    lf.title({ translate: "entity." + e.typeId + ".name" });
    lf.body({ rawtext: [{ text: "§c" }, { translate: "ia.lock.locked", with: [onm(e)] }] });
    lf.button({ translate: "ia.panel.close" });
    shw(lf, p, function () { });
    return;
  }
  upg(e, s);
  var nm = e.getDynamicProperty("ia:name");
  f.title(
    typeof nm == "string" && nm
      ? { text: nm }
      : { translate: "entity." + e.typeId + ".name" },
  );
  bd.push(
    { text: "§6" },
    { translate: "ia.panel.health" },
    { text: ": §f" + Math.round(s.hp * 100) + "%\n" },
  );
  if (own(e))
    bd.push(
      { text: "§6" },
      { translate: "ia.panel.owner" },
      { text: ": §f" + onm(e) + " §7" },
      { translate: lkk(e) ? "ia.panel.locked" : "ia.panel.unlocked" },
      { text: "\n" },
    );
  if (s.d.fuelType == "fat")
    bd.push(
      { text: "§6" },
      { translate: "ia.panel.food" },
      { text: ": §f" + (ut(e, s) > 0 ? "OK" : "-") + "\n" },
    );
  else if (s.fu.length) {
    var tf = 0;
    for (var x of s.fu) tf += x;
    bd.push(
      { text: "§6" },
      { translate: "ia.panel.fuel" },
      { text: ": " + (flw(e, s) ? "§c" : "§f") },
      { translate: "ia.panel.seconds", with: [String(Math.round(tf / 20))] },
      { text: "\n" },
    );
  }
  bd.push(
    { text: "§6" },
    { translate: "ia.panel.engine" },
    { text: ": §f" + Math.round(pw(e, s) * 100) + "% §7(" },
    { translate: "ia.panel.target" },
    { text: " " + Math.round(s.tg * 100) + "%)\n" },
  );
  for (var k in s.wp) {
    var W = s.wp[k],
      am = 0;
    if (W.t == "ap") continue;
    for (var q2 of W.ls) am += Math.max(0, q2.ammo);
    bd.push(
      { text: "§6" },
      { translate: "item.ia:" + W.id.slice(3) },
      { text: ": §f" },
      { translate: "ia.panel.ammo" },
      { text: " " + am + "\n" },
    );
  }
  var st = [];
  for (var kk of [
    "engineSpeed",
    "friction",
    "acceleration",
    "durability",
    "fuel",
    "wind",
    "stabilizer",
  ]) {
    var u = s.u[kk];
    if (Math.abs(u - 1) > 1e-4) {
      var pc = Math.round((u - 1) * 100);
      st.push(
        { text: pc * (SPOS[kk] ? 1 : -1) > 0 ? "§a" : "§c" },
        {
          translate: "immersive_aircraft.upgrade." + kk.toLowerCase(),
          with: [(pc >= 0 ? "+" : "") + pc],
        },
        { text: "\n" },
      );
    }
  }
  if (s.u.hud == 0)
    st.push(
      { text: "§a" },
      { translate: "immersive_aircraft.upgrade.hud" },
      { text: "\n" },
    );
  if (s.u.dials == 0)
    st.push(
      { text: "§a" },
      { translate: "immersive_aircraft.upgrade.dials" },
      { text: "\n" },
    );
  var ins0 = inv(e);
  if (ins0)
    for (var ui of s.d.slots.upgrade || []) {
      var ut2 = ins0.getItem(ui);
      if (ut2 && UPG[ut2.typeId] && Object.keys(UPG[ut2.typeId]).some(function (k4) {
        return !(k4 in s.d.props);
      }))
        st.push({ text: "§b" }, { translate: "item." + ut2.typeId }, { text: "\n" });
    }
  if (st.length) {
    bd.push({ text: "§6" }, { translate: "ia.panel.stats" }, { text: ":\n" });
    bd = bd.concat(st);
  }
  bd.push({ text: "\n§6" }, { translate: "ia.panel.slots" }, { text: ":\n" });
  var cn0 = inv(e);
  for (var ty in s.d.slots) {
    var r2 = s.d.slots[ty].filter(function (i) {
      return i < (cn0 ? cn0.size : 0);
    });
    if (!r2.length) continue;
    var rg =
      r2.length > 1
        ? r2[0] + 1 + "-" + (r2[r2.length - 1] + 1)
        : String(r2[0] + 1);
    if (ty == "inventory")
      bd.push(
        { text: "§7" },
        {
          translate: "ia.panel.cargo",
          with: [String(r2[0] + 1), String(r2[r2.length - 1] + 1)],
        },
        { text: "\n" },
      );
    else
      bd.push(
        { text: "§7" },
        { translate: "ia.panel.slot_n", with: [rg] },
        { text: ": §f" },
        { translate: "immersive_aircraft.slot." + ty },
        { text: "\n" },
      );
  }
  bd.push({ text: "\n§7" }, { translate: "ia.panel.inventory_hint" });
  f.body({ rawtext: bd });
  if (!lb) {
    f.button({ translate: "ia.panel.manage" });
    a.push("m");
  }
  if (
    !lb &&
    rs.some(function (x) {
      return !isP(x);
    })
  ) {
    f.button({ translate: "ia.panel.eject" });
    a.push("ej");
  }
  if (hsz(e, s) && !lb) {
    f.button({ translate: "ia.panel.cargo_bank", with: [String(s.bank + 1)] });
    a.push("bk");
  }
  if (mng(p, e)) {
    f.button({ translate: lkk(e) ? "ia.panel.unlock" : "ia.panel.lock" });
    a.push("lk");
  }
  if (!me && !lb && !rs.length) {
    f.button({ translate: "ia.panel.pickup" });
    a.push("pu");
  }
  if (me && cbo(e, s)) {
    f.button({ translate: "ia.panel.boost" });
    a.push("bo");
  }
  if (me && s.u.parachutes > 1.5 && !e.isOnGround) {
    f.button({ rawtext: [{ text: "§4§l" }, { translate: "ia.set.eject" }] });
    a.push("ej");
  } else if (me) {
    f.button({ translate: "ia.panel.dismount" });
    a.push("dm");
  }
  if (
    (me && rs.length > 1) ||
    (!me && rs.length && rs.length < s.d.passengers.length)
  ) {
    f.button({ translate: me ? "ia.panel.seat" : "ia.panel.board_seat" });
    a.push("st");
  }
  if (me && wls(p, e, s).length) {
    f.button({ rawtext: [{ translate: "ia.set.weapons" }, { text: ": §2" }, wnm(p, e, s)] });
    a.push("wp");
  }
  if (me && ghz(p, e)) {
    f.button({ translate: "ia.gr.title" });
    a.push("gr");
  }
  if (me && sto(s)) {
    f.button({ translate: "item.ia:stereo" });
    a.push("sr");
  }
  if (me && (s.u.cargoHooks > 1.5 || s.u.towHook > 1.5)) {
    f.button({ translate: s.hk ? "ia.hook.release" : "ia.hook.hook" });
    a.push("hk");
  }
  if (
    me &&
    Object.keys(s.wp).some(function (k3) {
      return s.wp[k3].t == "ap";
    })
  ) {
    f.button({ translate: "ia.panel.autopilot" });
    a.push("ap");
  }
  f.button({ translate: lst(q) ? "ia.panel.mouse_on" : "ia.panel.mouse_off" });
  a.push("mf");
  f.button({ translate: pfx(p) ? "ia.panel.fx_on" : "ia.panel.fx_off" });
  a.push("fx");
  f.button({
    translate: pcm(p) ? "ia.panel.camera_on" : "ia.panel.camera_off",
  });
  a.push("cm");
  f.button({ translate: "ia.panel.controls" });
  a.push("ct");
  if (p.commandPermissionLevel >= CommandPermissionLevel.GameDirectors) {
    f.button({ translate: "ia.panel.config" });
    a.push("cf");
  }
  f.button({ translate: "ia.panel.close" });
  a.push("x");
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined || !e.isValid) return;
    var x = a[r.selection];
    if (x == "m") slm(p, e);
    else if (x == "ej") {
      var rr2 = e.getComponent("minecraft:rideable");
      if (rr2) for (var mo of rdr(e)) if (!isP(mo)) rr2.ejectRider(mo);
      s.nob = T + 200;
      say(p, { translate: "ia.panel.ejected" });
    } else if (x == "fx") {
      var nf = !pfx(p);
      p.setDynamicProperty("ia:fx", nf);
      if (!nf && q.fov) {
        q.fov = 0;
        p.runCommand("camera @s fov_clear");
      }
      say(p, { translate: nf ? "ia.panel.fx_on" : "ia.panel.fx_off" });
    } else if (x == "bk") {
      bks(e, s);
      say(p, {
        translate: "ia.panel.cargo_bank_now",
        with: [String(s.bank + 1)],
      });
    } else if (x == "bo") {
      if (cbo(e, s)) {
        bst(e, s);
        p.dimension.playSound("firework.launch", p.location);
      }
    } else if (x == "dm") dsm(e, s, p);
    else if (x == "ej") ejc(p);
    else if (x == "st") stf(p, e);
    else if (x == "lk") {
      if (!mng(p, e)) return;
      if (!own(e)) {
        e.setDynamicProperty("ia:ow", p.id);
        e.setDynamicProperty("ia:on", p.name);
      }
      var nl = !lkk(e);
      e.setDynamicProperty("ia:lk", nl);
      say(p, { translate: nl ? "ia.lock.on" : "ia.lock.off" });
    } else if (x == "pu") pku(p, e, s);
    else if (x == "hk") hko(e, s, p);
    else if (x == "wp") wpk(p, e);
    else if (x == "sr") stm(p, e);
    else if (x == "gr") gem(p, e);
    else if (x == "ap") apf(p, e);
    else if (x == "mf") {
      q.mf = !lst(q);
      p.setDynamicProperty("ia:mf", q.mf);
      say(p, { translate: q.mf ? "ia.panel.mouse_on" : "ia.panel.mouse_off" });
    } else if (x == "cm") {
      var nv = !pcm(p);
      p.setDynamicProperty("ia:cam", nv);
      if (me) {
        if (nv) {
          p.camera.setCamera("minecraft:third_person");
          q.cam = true;
        } else if (q.cam) {
          p.camera.clear();
          q.cam = false;
        }
      }
      pan(p);
    } else if (x == "ct") ctl(p);
    else if (x == "cf") cfg(p);
  });
}
function tk1(c, i) {
  var y = c.getItem(i);
  if (!y) return;
  if (y.amount > 1) {
    y.amount--;
    c.setItem(i, y);
  } else c.setItem(i);
}
function alc(e) {
  var l = e.location;
  w.setDynamicProperty(
    "ia:l:" + e.id,
    JSON.stringify([
      Math.round(l.x),
      Math.round(l.y),
      Math.round(l.z),
      e.dimension.id,
      e.typeId,
    ]),
  );
}
function bnd(p, e) {
  var c = p.getComponent("minecraft:inventory").container,
    sl = p.selectedSlotIndex,
    it = c.getItem(sl);
  if (!it || it.typeId != "ia:aircraft_finder") return;
  it.setDynamicProperty("ia:bind", e.id);
  it.setLore([
    { rawtext: [{ text: "§7" }, { translate: "entity." + e.typeId + ".name" }] },
  ]);
  c.setItem(sl, it);
  alc(e);
  say(p, {
    translate: "ia.finder.bound",
    with: { rawtext: [{ translate: "entity." + e.typeId + ".name" }] },
  });
}
function flc(id) {
  var e = w.getEntity(id);
  if (e && e.isValid && isA(e)) {
    var l = e.location;
    return [l.x, l.y, l.z, e.dimension.id, e.typeId];
  }
  var x = w.getDynamicProperty("ia:l:" + id);
  if (typeof x != "string") return null;
  try {
    return JSON.parse(x);
  } catch (z) {
    return null;
  }
}
function fnd(p, it) {
  var id = it.getDynamicProperty("ia:bind");
  if (typeof id != "string") {
    if (T % 40 == 0) say(p, { translate: "ia.finder.unbound" });
    return;
  }
  var L0 = flc(id);
  if (!L0) {
    say(p, { translate: "ia.finder.gone" });
    wpr(p);
    return;
  }
  var nk = { translate: "entity." + L0[4] + ".name" };
  if (L0[3] != p.dimension.id) {
    say(p, { translate: "ia.finder.other_dim", with: { rawtext: [nk] } });
    wpr(p);
    return;
  }
  var dx = L0[0] - p.location.x,
    dz = L0[2] - p.location.z,
    rel = wr((Math.atan2(-dx, dz) * 180) / Math.PI - p.getRotation().y),
    ar = ["\u2191", "\u2197", "\u2192", "\u2198", "\u2193", "\u2199", "\u2190", "\u2196"][
      (((Math.round(rel / 45) % 8) + 8) % 8)
    ];
  say(p, {
    translate: "ia.finder.dist",
    with: {
      rawtext: [
        nk,
        { text: String(Math.round(Math.sqrt(dx * dx + dz * dz))) },
        { text: ar },
      ],
    },
  });
  var q = pst(p);
  try {
    var dl = { dimension: w.getDimension(L0[3]), x: L0[0], y: L0[1], z: L0[2] };
    if (!q.wpt || !q.wpt.isValid) {
      q.wpt = new LocationWaypoint(
        dl,
        { textureBoundsList: [{ lowerBound: 0, texture: WaypointTexture.SmallStar }] },
        { red: 1, green: 0.65, blue: 0.1 },
      );
      p.locatorBar.addWaypoint(q.wpt);
    } else q.wpt.setDimensionLocation(dl);
  } catch (x) { }
}
function wpr(p) {
  var q = pst(p);
  if (!q.wpt) return;
  try {
    p.locatorBar.removeWaypoint(q.wpt);
  } catch (x) { }
  try {
    q.wpt.remove();
  } catch (x) { }
  q.wpt = null;
}
function stf(p, e) {
  var s = gs(e),
    rs = rdr(e),
    f = new ActionFormData(),
    n = e.getComponent("minecraft:rideable"),
    sc = n ? n.seatCount : s.d.passengers.length;
  f.title({ translate: "ia.panel.seat_title" });
  for (var i = 0; i < sc; i++) {
    var o = rs[i],
      lb = [
        { translate: i == 0 ? "ia.panel.seat_pilot" : "immersive_aircraft.seat_selected", with: [String(i + 1)] },
        { text: " - " },
      ];
    if (o) lb.push(isP(o) ? { text: o.name } : { translate: "entity." + o.typeId + ".name" });
    else lb.push({ translate: "ia.panel.seat_free" });
    f.button({ rawtext: lb });
  }
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined || !e.isValid) return;
    sws(e, p, r.selection);
  });
}
function sws(e, p, j, n) {
  var rr = e.getComponent("minecraft:rideable");
  if (!rr) {
    if (n) return;
    e.triggerEvent("ia:board_on");
    sy.runTimeout(function () {
      if (e.isValid && p.isValid) sws(e, p, j, 1);
    }, 2);
    return;
  }
  var rs = rr.getRiders(),
    i = rs.findIndex(function (x) {
      return x.id == p.id;
    });
  if (i == j) return;
  var o = rs.slice();
  if (i < 0) {
    if (o.length >= rr.seatCount) return;
    if (j < o.length) o.splice(j, 0, p);
    else o.push(p);
  } else if (j < o.length) {
    o[i] = o[j];
    o[j] = p;
  } else {
    o.splice(i, 1);
    o.push(p);
  }
  for (var x of rs) rr.ejectRider(x);
  sy.run(function () {
    if (!e.isValid) return;
    var r2 = e.getComponent("minecraft:rideable");
    if (!r2) return;
    for (var y of o) if (y.isValid) r2.addRider(y);
    var k = o.indexOf(p);
    if (p.isValid)
      say(p, { translate: "immersive_aircraft.seat_selected", with: [String(k + 1)] });
  });
}
var APB = [
  ["plains", /^(plains|sunflower_plains)$/, 0],
  ["forest", /^(forest|forest_hills|flower_forest|birch_forest.*)$/, 0],
  ["dark_forest", /^roofed_forest/, 0],
  ["taiga", /^(taiga.*|mega_taiga.*|redwood_taiga.*)$/, 0],
  ["snowy", /^(cold_taiga.*|ice_plains|ice_mountains|snowy_slopes|grove|cold_beach|frozen_river)$/, 0],
  ["ice_spikes", /^ice_plains_spikes$/, 0],
  ["mountains", /^(extreme_hills.*|stony_peaks|jagged_peaks|frozen_peaks|meadow)$/, 0],
  ["desert", /^desert/, 0],
  ["badlands", /^mesa/, 0],
  ["savanna", /^savanna/, 0],
  ["jungle", /^(jungle.*|bamboo_jungle.*)$/, 0],
  ["swamp", /^(swampland.*|mangrove_swamp)$/, 0],
  ["cherry_grove", /^cherry_grove$/, 0],
  ["mushroom", /^mushroom_island/, 0],
  ["ocean", /ocean$/, 0],
  ["beach", /^(beach|stone_beach)$/, 0],
  ["river", /^river$/, 0],
  ["pale_garden", /^pale_garden$/, 0],
  ["nether_wastes", /^(hell|nether_wastes)$/, 1],
  ["crimson_forest", /^crimson_forest$/, 1],
  ["warped_forest", /^warped_forest$/, 1],
  ["soul_sand_valley", /^soul_?sand_valley$/, 1],
  ["basalt_deltas", /^basalt_deltas$/, 1],
];
var APS = [
  ["village", ["minecraft:bell"], 0, -14, 8],
  ["desert_pyramid", ["minecraft:blue_terracotta"], 0, -16, 8],
  ["jungle_temple", ["minecraft:sticky_piston"], 0, -16, 12],
  ["ocean_monument", ["minecraft:sea_lantern", "minecraft:dark_prismarine"], 0, -32, 2],
  ["ruined_portal", ["minecraft:crying_obsidian"], 0, -10, 10],
  ["nether_fortress", ["minecraft:nether_brick_fence"], 1, 30, 118],
  ["bastion", ["minecraft:gilded_blackstone"], 1, 30, 118],
  ["end_city", ["minecraft:purpur_block", "minecraft:end_rod"], 2, 40, 170],
];
var APBX = null;
var ABD = /water|lava|leaves|fire|cactus|magma|powder_snow|berry|dripstone|campfire|bamboo$/;
function dmx(dm) {
  return dm.id == "minecraft:nether" ? 1 : dm.id == "minecraft:the_end" ? 2 : 0;
}
function bid(b) {
  return String((b && b.id) || b).replace(/^minecraft:/, "").toLowerCase();
}
function apb(di) {
  if (!APBX) {
    var ids = [];
    try {
      ids = BiomeTypes.getAll().map(bid);
    } catch (x) { }
    APBX = APB.filter(function (b) {
      return !ids.length || ids.some(function (i) {
        return b[1].test(i);
      });
    });
  }
  return APBX.filter(function (b) {
    return b[2] == di;
  });
}
function apn(o) {
  return o.m == "b"
    ? { translate: "ia.biome." + o.v }
    : o.m == "s"
      ? { translate: "ia.structure." + o.v }
      : { text: o.n || "?" };
}
function apo(e, s, p, on) {
  s.ap = on;
  s.apa = false;
  s.apt = undefined;
  s.aph = undefined;
  s.apr = undefined;
  s.aps2 = undefined;
  s.apk = undefined;
  s.apv = undefined;
  s.apn2 = false;
  s.apb2 = false;
  s.apy = s.yaw;
  s.apw = s.yaw;
  if (on && !s.apj) {
    var x = e.getDynamicProperty("ia:apd");
    if (typeof x == "string")
      try {
        var o = JSON.parse(x);
        s.apj = o instanceof Array ? { m: "c", d: o, l: false } : o;
      } catch (z) { }
  }
  say(p, { translate: on ? "ia.ap.on" : "ia.ap.off" });
  e.dimension.playSound(on ? "random.orb" : "random.click", e.location);
}
function apf(p, e) {
  var s = gs(e),
    f = new ActionFormData(),
    a = [],
    di = dmx(e.dimension);
  f.title({ translate: "ia.ap.title" });
  f.button({ translate: "ia.ap.coords" });
  a.push("c");
  f.button({ translate: "ia.ap.player" });
  a.push("p");
  f.button({ translate: "ia.ap.biome" });
  a.push("b");
  f.button({ translate: "ia.ap.structure" });
  a.push("s");
  f.button({ translate: "ia.ap.finder" });
  a.push("f");
  f.button({ translate: "ia.ap.straight" });
  a.push("x");
  if (s.ap) {
    f.button({ translate: "ia.ap.stop" });
    a.push("o");
  }
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined || !e.isValid) return;
    var x = a[r.selection];
    if (x == "o") return apo(e, s, p, false);
    if (x == "x") return aps(e, s, p, { m: "x" });
    if (x == "f") {
      var it = hnd(p),
        id = it && it.typeId == "ia:aircraft_finder" ? it.getDynamicProperty("ia:bind") : undefined,
        L0 = typeof id == "string" ? flc(id) : null;
      if (!L0) say(p, { translate: "ia.ap.no_finder" });
      else aps(e, s, p, { m: "c", d: [Math.round(L0[0]), Math.round(L0[2])], l: true });
      return;
    }
    var m = new ModalFormData(),
      ls = [];
    if (x == "c") {
      var l = e.location;
      m.title({ translate: "ia.ap.coords" });
      m.textField({ translate: "ia.ap.x" }, String(Math.round(l.x)), { defaultValue: String(Math.round(l.x)) });
      m.textField({ translate: "ia.ap.z" }, String(Math.round(l.z)), { defaultValue: String(Math.round(l.z)) });
    } else if (x == "p") {
      ls = w.getAllPlayers().filter(function (q) {
        return q.id != p.id;
      });
      if (!ls.length) return say(p, { translate: "ia.ap.no_players" });
      m.title({ translate: "ia.ap.player" });
      m.dropdown({ translate: "ia.ap.player.pick" }, ls.map(function (q) {
        return q.name;
      }));
    } else if (x == "b") {
      ls = apb(di);
      if (!ls.length) return say(p, { translate: "ia.ap.none_here" });
      m.title({ translate: "ia.ap.biome" });
      m.dropdown({ translate: "ia.ap.biome.pick" }, ls.map(function (b) {
        return { translate: "ia.biome." + b[0] };
      }));
    } else {
      ls = APS.filter(function (t) {
        return t[2] == di;
      });
      if (!ls.length) return say(p, { translate: "ia.ap.none_here" });
      m.title({ translate: "ia.ap.structure" });
      m.dropdown({ translate: "ia.ap.structure.pick" }, ls.map(function (t) {
        return { translate: "ia.structure." + t[0] };
      }));
    }
    m.toggle({ translate: "ia.ap.land" }, { defaultValue: true });
    shw(m, p, function (r2) {
      if (r2.canceled || !r2.formValues || !e.isValid) return;
      var v = r2.formValues,
        ld = v[v.length - 1] !== false;
      if (x == "c") {
        var nx = parseFloat(v[0]),
          nz = parseFloat(v[1]);
        if (isFinite(nx) && isFinite(nz)) aps(e, s, p, { m: "c", d: [Math.round(nx), Math.round(nz)], l: ld });
      } else if (x == "p") {
        var q = ls[v[0]];
        if (q) aps(e, s, p, { m: "p", v: q.id, n: q.name, l: ld });
      } else if (ls[v[0]]) aps(e, s, p, { m: x, v: ls[v[0]][0], l: ld });
    });
  });
}
function aps(e, s, p, o) {
  var w0 = s.ap;
  s.apj = o;
  if (!w0) apo(e, s, p, true);
  s.apa = false;
  s.aph = undefined;
  s.apr = undefined;
  s.aps2 = undefined;
  s.apq = undefined;
  s.apk = undefined;
  s.apv = undefined;
  s.apn2 = false;
  s.apb2 = false;
  e.setDynamicProperty("ia:apd", JSON.stringify(o));
  say(
    p,
    o.m == "c"
      ? { translate: "ia.ap.set", with: [String(o.d[0]), String(o.d[1])] }
      : o.m == "x"
        ? { translate: "ia.ap.cruise" }
        : o.m == "p"
          ? { translate: "ia.ap.follow", with: { rawtext: [apn(o)] } }
          : { translate: "ia.ap.search", with: { rawtext: [apn(o)] } },
  );
}
function aht(dm, x, z, nt, y) {
  try {
    if (!dm.isChunkLoaded(v3(x, 0, z))) return null;
    if (nt) {
      var h = dm.getBlockFromRay(v3(x, Math.min(y + 6, 120), z), v3(0, -1, 0), {
        maxDistance: 150,
        includeLiquidBlocks: true,
        includePassableBlocks: false,
      });
      return h ? h.block.location.y : dm.heightRange.min;
    }
    var b = dm.getTopmostBlock({ x: x, z: z });
    return b ? b.location.y : null;
  } catch (k) {
    return null;
  }
}
function agd(dm, x, z, nt, y) {
  var t = aht(dm, x, z, nt, y);
  if (t === null) return null;
  try {
    var h = dm.getBlockFromRay(v3(x, t + 1.5, z), v3(0, -1, 0), {
      maxDistance: 12,
      includeLiquidBlocks: true,
      includePassableBlocks: false,
    });
    return h ? { y: h.block.location.y, t: h.block.typeId } : null;
  } catch (k) {
    return null;
  }
}
function apg(e, s, yw, far, cr0) {
  var l = e.location,
    dm = e.dimension,
    nt = dmx(dm) == 1,
    hr = dm.heightRange,
    cr = cr0 || (s.d.cls == "airplane" ? 16 : 10),
    d = v3(-Math.sin(rd(yw)), 0, Math.cos(rd(yw))),
    r = v3(d.z, 0, -d.x),
    top = -1e4,
    un = false;
  for (var k of [0, 6, 12, 20, 30, 42, 56, 72, 92, 116, 144]) {
    if (far !== undefined && k > far + 10) break;
    for (var j = -1; j <= 1; j++) {
      var h = aht(dm, l.x + d.x * k + r.x * j * 6, l.z + d.z * k + r.z * j * 6, nt, l.y);
      if (h === null) un = true;
      else top = Math.max(top, h);
    }
  }
  var tg = top < -9e3 ? l.y : top + cr;
  if (un && top > -9e3) tg = Math.max(tg, Math.min(l.y, top + 60));
  return Math.min(Math.max(tg, hr.min + 10), nt ? 112 : hr.max - 12);
}
function apx(e, s, sp) {
  var l = e.location,
    dm = e.dimension,
    D = Math.max(24, sp * 70),
    o = v3(l.x, l.y + Math.max(0.5, ((s.d.size || [2, 1])[1] || 1) * 0.5), l.z);
  var fn = function (a) {
    try {
      var h = dm.getBlockFromRay(o, v3(-Math.sin(rd(a)), 0, Math.cos(rd(a))), {
        maxDistance: D,
        includeLiquidBlocks: false,
        includePassableBlocks: false,
      });
      return h ? { d: ln(ad(h.block.location, sc(o, -1))), p: h.block.location } : null;
    } catch (x) {
      return null;
    }
  };
  fn.D = D;
  return fn;
}
function apyw(e, s, yw) {
  s.apw = yw;
  s.mx = s.d.cls == "quadrocopter" ? 0 : cl((-wr(yw - s.yaw) - s.px.s * P(s, "yawSpeed") * 8) / 20, -1, 1);
}
function appt(s, pt) {
  s.mz = cl((pt - s.pit - s.pz.s * P(s, "pitchSpeed") * 8) / 20, -1, 1);
}
function apk(e, s, g) {
  var l = e.location,
    dm = e.dimension,
    nt = dmx(dm) == 1,
    b0 = g ? (Math.atan2(-(g.x - l.x), g.z - l.z) * 180) / Math.PI : s.yaw,
    ba = b0,
    bl = -1;
  for (var i = 0; i < 16; i++) {
    var a = b0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 22.5,
      d = v3(-Math.sin(rd(a)), 0, Math.cos(rd(a))),
      L = 48;
    for (var hh of [0.6, 2.2]) {
      try {
        var hb = dm.getBlockFromRay(v3(l.x, l.y + hh, l.z), d, {
          maxDistance: 48,
          includeLiquidBlocks: false,
          includePassableBlocks: false,
        });
        if (hb) L = Math.min(L, ln(ad(hb.block.location, sc(l, -1))));
      } catch (x) { }
    }
    for (var k = 6; k < L; k += 6) {
      var q = agd(dm, l.x + d.x * k, l.z + d.z * k, nt, l.y);
      if (q && q.y >= Math.floor(l.y)) {
        L = k;
        break;
      }
    }
    if (L >= 44) return a;
    if (L > bl) {
      bl = L;
      ba = a;
    }
  }
  return ba;
}
function tko(e, s, pi, g) {
  var l = e.location,
    c = s.d.cls,
    og = e.isOnGround;
  if (T % 20 == 0) say(pi, { translate: "ia.ap.takeoff" });
  if (s.apk === undefined) s.apk = (c == "airplane" || c == "gyrodyne") && og ? apk(e, s, g) : s.yaw;
  var ty = apg(e, s, s.apk, 40);
  if (c == "airplane") {
    apyw(e, s, s.apk);
    s.my = 0;
    if (og) {
      var al = Math.abs(wr(s.apk - s.yaw)) < 6;
      stg(e, s, al ? 1 : 0);
      s.tx = al ? 1 : 0;
      s.lu = al ? 1 : 0;
      appt(s, 0);
      return false;
    }
    stg(e, s, 1);
    s.tx = 0;
    s.lu = 0;
    appt(s, -12);
    return (s.agl || 99) > 10 && l.y > ty - 8;
  }
  apyw(e, s, s.apk);
  var al2 = !og || Math.abs(wr(s.apk - s.yaw)) < 8;
  s.my = al2 ? 1 : 0;
  s.mz = c == "gyrodyne" && s.tg < 1 && al2 ? 1 : 0;
  return !og && (s.agl || 99) > 8 && l.y > ty - 6;
}
function apfl(dm, x, z, nt, y0, rf) {
  var c = agd(dm, x, z, nt, y0);
  if (!c || ABD.test(c.t)) return null;
  var my = c.y;
  for (var j = 0; j < 8; j++) {
    var q = agd(dm, x + Math.cos(j * 0.785) * rf, z + Math.sin(j * 0.785) * rf, nt, y0);
    if (!q || ABD.test(q.t) || Math.abs(q.y - c.y) > 1) return null;
    my = Math.max(my, q.y);
  }
  return { x: Math.floor(x) + 0.5, z: Math.floor(z) + 0.5, y: my };
}
function apr(e, s, x, z, nt, y0) {
  var dm = e.dimension,
    L = s.k == "bamboo_hopper" ? 64 : 56,
    l = e.location,
    b0 = (Math.atan2(-(x - l.x), z - l.z) * 180) / Math.PI,
    st = agd(dm, x, z, nt, y0);
  if (!st || ABD.test(st.t)) return null;
  for (var i = 0; i < 8; i++) {
    var a = b0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 45,
      d = v3(-Math.sin(rd(a)), 0, Math.cos(rd(a))),
      r = v3(d.z, 0, -d.x),
      ok = true;
    for (var k = 0; k <= L && ok; k += 5)
      for (var j = -1; j <= 1 && ok; j++) {
        var q = agd(dm, x + d.x * k + r.x * j * 2.5, z + d.z * k + r.z * j * 2.5, nt, y0);
        if (!q || ABD.test(q.t) || Math.abs(q.y - st.y) > 1) ok = false;
      }
    for (var k2 = 10; k2 <= 130 && ok; k2 += 10) {
      var h = aht(dm, x - d.x * k2, z - d.z * k2, nt, y0);
      if (h !== null && h > st.y - 0.5 + (k2 + 6) * 0.12) ok = false;
    }
    if (ok) return { x: x, z: z, y: st.y, yw: a, L: L };
  }
  return null;
}
function aplS(e, s, g, mn) {
  var pl = s.d.cls == "airplane",
    q = s.aps2;
  if (!q || q.gx != g.x || q.gz != g.z) {
    var cs = [];
    for (var r = mn || 0; r <= (pl ? 64 : 56); r += pl ? 8 : 4) {
      var n = r ? Math.max(6, Math.round(r / (pl ? 3 : 2))) : 1;
      for (var i = 0; i < n; i++) cs.push([g.x + Math.cos((i / n) * 6.283) * r, g.z + Math.sin((i / n) * 6.283) * r]);
    }
    q = s.aps2 = { gx: g.x, gz: g.z, c: cs, i: 0 };
  }
  var dm = e.dimension,
    nt = dmx(dm) == 1,
    y0 = e.location.y,
    rf = Math.ceil(((s.d.size || [2])[0] || 2) / 2) + 1;
  for (var k = 0; k < (pl ? 3 : 8) && q.i < q.c.length; k++, q.i++) {
    var x = q.c[q.i][0],
      z = q.c[q.i][1],
      R = pl ? apr(e, s, x, z, nt, y0) : apfl(dm, x, z, nt, y0, rf);
    if (R) return R;
  }
  return q.i >= q.c.length ? null : undefined;
}
function apdn(e, s, pi) {
  if (s.d.cls == "airplane") stg(e, s, 0);
  s.apj = undefined;
  e.setDynamicProperty("ia:apd", undefined);
  apo(e, s, pi, false);
  pi.onScreenDisplay.setTitle({ translate: "ia.ap.landed" }, {
    fadeInDuration: 5,
    stayDuration: 40,
    fadeOutDuration: 10,
  });
  e.dimension.playSound("random.levelup", e.location);
}
function apLa(e, s, pi, R) {
  var l = e.location,
    d = v3(-Math.sin(rd(R.yw)), 0, Math.cos(rd(R.yw))),
    tx = R.x + d.x * 6,
    tz = R.z + d.z * 6,
    rx = l.x - tx,
    rz = l.z - tz,
    at = rx * d.x + rz * d.z,
    xt = rx * d.z - rz * d.x,
    sp = ln(sv(s)),
    og = e.isOnGround,
    gy = R.y + 1,
    he = Math.abs(wr(R.yw - s.yaw)),
    gp = gy + 1 + Math.max(0, -at) * 0.12;
  s.my = 0;
  s.tx = 0;
  s.lu = 0;
  if (og && s.aph != "r") s.aph = "r";
  if (s.aph == "a") {
    var yw;
    if (at > -45) s.apb2 = false;
    if (at < -150) s.apb2 = true;
    if (!s.apb2) {
      var bx = tx - d.x * 175,
        bz = tz - d.z * 175;
      yw = (Math.atan2(-(bx - l.x), bz - l.z) * 180) / Math.PI;
    } else yw = R.yw + cl(xt * 3, -80, 80);
    if (s.apb2 && at <= -60 && Math.abs(xt) < 8 && he < 15) s.aph = "f";
    apyw(e, s, yw);
    var ty = Math.max(s.apb2 ? gp : gy + 22, apg(e, s, yw, 60, 6));
    stg(e, s, 0.8);
    appt(s, cl(-(ty - l.y) * 1.2, -18, 14));
    return;
  }
  if (s.aph == "f") {
    if (og) {
      s.aph = "r";
      return;
    }
    var h = l.y - gy,
      hi = l.y - gp;
    if ((at > R.L * 0.78 && h > 1.5) || Math.abs(xt) > 25 || he > 60) {
      s.aph = "a";
      return;
    }
    apyw(e, s, R.yw + cl(xt * 2.5, -35, 35));
    if (h < 4 && at > -14) {
      stg(e, s, 0);
      appt(s, h < 1.5 ? -2 : 2);
    } else {
      stg(e, s, cl(0.45 + (0.42 - sp) * 1.5 - hi * 0.15, 0, 0.9));
      appt(s, cl(hi * 1.6, -10, 14));
    }
    return;
  }
  apyw(e, s, R.yw);
  stg(e, s, 0);
  s.my = -1;
  appt(s, 0);
  if (og && sp < 0.04) apdn(e, s, pi);
}
function apLv(e, s, pi, R) {
  var l = e.location,
    c = s.d.cls,
    dx = R.x - l.x,
    dz = R.z - l.z,
    hd = Math.hypot(dx, dz),
    sp = ln(sv(s)),
    og = e.isOnGround,
    gy = R.y + 1,
    h = l.y - gy,
    gr = c == "gyrodyne" && s.tg < 1;
  apyw(e, s, hd > 1.5 ? (Math.atan2(-dx, dz) * 180) / Math.PI : s.yaw);
  if (s.aph == "a") {
    var ty = Math.max(gy + 8, apg(e, s, s.apw, Math.min(hd, 100)));
    s.my = cl((ty - l.y) / 8, -1, 1);
    var f = hd > 40 ? 0.85 : cl(hd / 45, 0.08, 0.85);
    if (sp > 0.05 + hd * 0.02) f = -0.3;
    s.mz = gr ? 1 : f;
    if (hd < 3 && sp < 0.15) s.aph = "l";
    return;
  }
  if (og) return apdn(e, s, pi);
  s.mz = gr ? 1 : hd > 1 ? cl(hd / 25, 0.05, 0.25) : 0;
  var tv = -cl(0.03 + h * 0.025, 0.05, 0.4);
  s.my = cl((tv - s.vy) * 12, -1, 1);
}
function apsB(b, dm, x, z, l, nt) {
  var y = l.y;
  if (!nt) {
    var tb = dm.getTopmostBlock({ x: x, z: z });
    if (tb) y = tb.location.y + 1;
  }
  return b[1].test(bid(dm.getBiome(v3(x, y, z)))) ? [x, z] : null;
}
function apsS(t, dm, x0, z0, l, nt) {
  var y0 = t[3],
    y1 = t[4],
    hr = dm.heightRange;
  if (t[2] == 0) {
    var hs = [[8, 8], [1, 1], [14, 1], [1, 14], [14, 14]].map(function (p2) {
      return aht(dm, x0 + p2[0], z0 + p2[1], nt, l.y);
    }).filter(function (h2) {
      return h2 !== null;
    });
    if (!hs.length) return null;
    y0 = Math.min.apply(null, hs) + t[3];
    y1 = Math.max.apply(null, hs) + t[4];
  }
  y0 = Math.max(hr.min, Math.floor(y0));
  y1 = Math.min(hr.max - 1, Math.ceil(y1));
  var hv = function (x, z, n) {
    return dm.containsBlock(new BlockVolume(v3(x, y0, z), v3(x + n - 1, y1, z + n - 1)), { includeTypes: t[1] }, false);
  };
  if (!hv(x0, z0, 16)) return null;
  var a = [x0, z0, 16];
  while (a[2] > 1) {
    var h = a[2] / 2,
      nx = null;
    for (var c of [[0, 0], [h, 0], [0, h], [h, h]])
      if (hv(a[0] + c[0], a[1] + c[1], h)) {
        nx = [a[0] + c[0], a[1] + c[1], h];
        break;
      }
    if (!nx) break;
    a = nx;
  }
  return [a[0] + 0.5, a[1] + 0.5];
}
function apsc(o, l, dm, q) {
  var B = o.m == "b",
    tb = B
      ? APB.find(function (x) {
        return x[0] == o.v;
      })
      : APS.find(function (x) {
        return x[0] == o.v;
      });
  if (!tb) return null;
  var G = B ? 8 : 16,
    R = B ? 64 : 32,
    nt = dmx(dm) == 1,
    st = Date.now();
  if (q.ox === undefined || Math.hypot(l.x - q.ox, l.z - q.oz) > 48) {
    q.ox = l.x;
    q.oz = l.z;
    q.r = 0;
  }
  var cx = Math.floor(q.ox / G),
    cz = Math.floor(q.oz / G);
  for (; q.r <= R; q.r++) {
    var r = q.r,
      any = false,
      lft = false;
    for (var ix = -r; ix <= r; ix++)
      for (var iz = -r; iz <= r; iz += ix == -r || ix == r ? 1 : 2 * r || 1) {
        var gx = cx + ix,
          gz = cz + iz,
          k = gx + "," + gz;
        if (q.sc[k]) {
          any = true;
          continue;
        }
        if (Date.now() - st > 3) return null;
        var x = gx * G + G / 2,
          z = gz * G + G / 2,
          h = null;
        try {
          if (!dm.isChunkLoaded(v3(x, 0, z))) {
            lft = true;
            continue;
          }
          any = true;
          h = B ? apsB(tb, dm, x, z, l, nt) : apsS(tb, dm, gx * G, gz * G, l, nt);
          q.sc[k] = 1;
        } catch (y) {
          lft = true;
        }
        if (h) return h;
      }
    if (!any && lft && r > 2) {
      q.r = R + 1;
      return null;
    }
  }
  return null;
}
function apsd(o, l, dm, q) {
  if (q.sd == 2 || typeof dm.calculateClosestBiomeFromSeed != "function") {
    q.sd = 2;
    return null;
  }
  if (!q.sl) {
    var b = APB.find(function (x) {
      return x[0] == o.v;
    }),
      ids = [];
    try {
      ids = BiomeTypes.getAll()
        .map(function (t) {
          return t.id;
        })
        .filter(function (i) {
          return b && b[1].test(bid(i));
        });
    } catch (x) { }
    q.sl = ids;
    q.si = 0;
    q.sb = null;
  }
  if (q.si < q.sl.length) {
    try {
      var r = dm.calculateClosestBiomeFromSeed(v3(l.x, l.y, l.z), q.sl[q.si]);
      if (r && (!q.sb || Math.hypot(r.x - l.x, r.z - l.z) < Math.hypot(q.sb[0] - l.x, q.sb[1] - l.z))) q.sb = [Math.round(r.x), Math.round(r.z)];
    } catch (x) { }
    q.si++;
    if (q.si < q.sl.length) return undefined;
  }
  q.sd = 2;
  return q.sb;
}
function apsi(o, h, l, dm) {
  var b = APB.find(function (x) {
    return x[0] == o.v;
  }),
    nt = dmx(dm) == 1,
    a0 = Math.atan2(h[1] - l.z, h[0] - l.x),
    ok = function (x, z) {
      try {
        return dm.isChunkLoaded(v3(x, 0, z)) && !!apsB(b, dm, x, z, l, nt);
      } catch (y) {
        return false;
      }
    };
  if (!b) return h;
  for (var rd of [0, 24, 40, 56])
    for (var i = 0; i < (rd ? 8 : 1); i++) {
      var a = a0 + ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI) / 4,
        x = h[0] + Math.cos(a) * rd,
        z = h[1] + Math.sin(a) * rd;
      if (ok(x, z) && ok(x + 16, z) && ok(x - 16, z) && ok(x, z + 16) && ok(x, z - 16)) return [Math.round(x), Math.round(z)];
    }
  return h;
}
function apsw(e, s, pi, o) {
  var l = e.location,
    dm = e.dimension,
    q = s.apq;
  if (!q) q = s.apq = { i: 0, cx: l.x, cz: l.z, sc: {} };
  if (q.wx === undefined) {
    var L = 288 * (Math.floor(q.i / 2) + 1),
      dv = [[0, -1], [1, 0], [0, 1], [-1, 0]][q.i % 4];
    q.wx = q.cx + dv[0] * L;
    q.wz = q.cz + dv[1] * L;
  }
  if (Math.hypot(q.wx - l.x, q.wz - l.z) < 30) {
    q.cx = q.wx;
    q.cz = q.wz;
    q.i++;
    q.wx = undefined;
    if (q.i > 16) {
      say(pi, { translate: "ia.ap.notfound", with: { rawtext: [apn(o)] } });
      s.apj = { m: "c", d: [Math.round(l.x), Math.round(l.z)], l: false };
      return null;
    }
    return apsw(e, s, pi, o);
  }
  {
    var sd = o.m == "b" ? apsd(o, l, dm, q) : null,
      hit = sd || (sd === undefined ? null : apsc(o, l, dm, q));
    if (hit && o.m == "b") {
      var h2 = apsi(o, hit, l, dm);
      if (h2 != hit) o.fi = 1;
      hit = h2;
    }
    if (hit) {
      o.f = hit;
      e.setDynamicProperty("ia:apd", JSON.stringify(o));
      pi.onScreenDisplay.setTitle({ translate: "ia.ap.found", with: { rawtext: [apn(o)] } }, {
        fadeInDuration: 5,
        stayDuration: 40,
        fadeOutDuration: 10,
      });
      e.dimension.playSound("random.orb", l);
      return { x: hit[0], z: hit[1] };
    }
  }
  if (T % 40 == 0) say(pi, { translate: "ia.ap.search", with: { rawtext: [apn(o)] } });
  return { x: q.wx, z: q.wz };
}
function apc(e, s, pi) {
  var l = e.location,
    c = s.d.cls,
    pl = c == "airplane",
    dm = e.dimension,
    og = e.isOnGround,
    o = s.apj || { m: "x" },
    sp = ln(sv(s)),
    g = null,
    fl = false,
    ld = o.l !== false && o.m != "x";
  if (s.d.fuelType != "fat" && ut(e, s) == 0) {
    apo(e, s, pi, false);
    say(pi, { translate: "ia.ap.no_fuel" });
    return;
  }
  if (o.m == "c") g = { x: o.d[0], z: o.d[1] };
  else if (o.m == "p") {
    var tp = w.getEntity(o.v);
    if (tp && tp.isValid && tp.dimension.id == dm.id) {
      var tl = tp.location,
        tr = rdo(tp);
      g = { x: Math.round(tl.x / 8) * 8, z: Math.round(tl.z / 8) * 8, y: tl.y };
      fl = !(tr ? tr.isOnGround : tp.isOnGround);
      if (s.apr && Math.hypot(s.apr.x - tl.x, s.apr.z - tl.z) > 40) {
        s.apr = undefined;
        s.aps2 = undefined;
        if (s.aph != "t") s.aph = "c";
      }
    } else if (T % 40 == 0) say(pi, { translate: "ia.ap.lost", with: { rawtext: [apn(o)] } });
  } else if (o.m == "b" || o.m == "s") {
    if (o.m == "b" && o.f && !o.fi && T % 20 == 0 && Math.hypot(o.f[0] - l.x, o.f[1] - l.z) < 140) {
      var f2 = apsi(o, o.f, l, dm);
      if (f2 != o.f) {
        o.f = f2;
        o.fi = 1;
        e.setDynamicProperty("ia:apd", JSON.stringify(o));
        s.apr = undefined;
        s.aps2 = undefined;
      }
    }
    g = o.f ? { x: o.f[0], z: o.f[1] } : apsw(e, s, pi, o);
  }
  if (!s.aph || (og && s.aph == "c" && sp < 0.05)) {
    s.aph = og ? "t" : "c";
    s.apk = undefined;
  }
  if (s.aph == "t") {
    if (tko(e, s, pi, g)) s.aph = "c";
    return;
  }
  if (s.apr && s.aph != "c") {
    if (T % 20 == 0) say(pi, { translate: "ia.ap.landing" });
    if (pl) apLa(e, s, pi, s.apr);
    else apLv(e, s, pi, s.apr);
    return;
  }
  var yw = s.apy,
    cr = pl ? 16 : 10,
    nt = dmx(dm) == 1,
    cl2 = false;
  if (g) {
    var dx = g.x - l.x,
      dz = g.z - l.z,
      dd = Math.sqrt(dx * dx + dz * dz);
    cl2 = ld && !fl && !s.apn2 && (o.m == "c" || o.m == "p" || !!o.f);
    yw = (Math.atan2(-dx, dz) * 180) / Math.PI;
    if (cl2 && dd < (pl ? 260 : 80) && dm.isChunkLoaded(v3(g.x, 0, g.z))) {
      var R = aplS(e, s, g, o.m == "p" ? 8 : 0);
      if (R) {
        s.apr = R;
        s.aph = "a";
        s.aps2 = undefined;
      } else if (R === null) {
        s.apn2 = true;
        say(pi, { translate: "ia.ap.nosite" });
      }
    }
    if (dd < 48) {
      yw += 75;
      if (!s.apa && !cl2) {
        s.apa = true;
        pi.onScreenDisplay.setTitle({ translate: "ia.ap.arrived" }, {
          fadeInDuration: 5,
          stayDuration: 40,
          fadeOutDuration: 10,
        });
        e.dimension.playSound("random.levelup", l);
      }
    } else if (T % 20 == 0 && o.m != "b" && o.m != "s") say(pi, { translate: "ia.ap.dist", with: [String(Math.round(dd))] });
    else if (T % 20 == 0 && o.f) say(pi, { translate: "ia.ap.dist", with: [String(Math.round(dd))] });
  } else if (T % 40 == 0 && o.m == "x") say(pi, { translate: "ia.ap.cruise" });
  if (s.apv && T < s.apv.t) yw = s.apv.y;
  if (s.apt === undefined || T % 10 == 0) s.apt = apg(e, s, yw);
  if (!nt && (!g || !cl2 || Math.hypot(g.x - l.x, g.z - l.z) > 300)) s.apt = Math.max(s.apt, Math.min(100, dm.heightRange.max - 12));
  if (fl && g) s.apt = Math.max(s.apt, g.y + 8);
  var sl = false;
  if (T % 4 == 0 || s.apob > T) {
    var ox = apx(e, s, Math.max(sp, 0.3)),
      hb = ox(yw);
    if (hb) {
      var th = aht(dm, hb.p.x + 0.5, hb.p.z + 0.5, nt, l.y);
      th = th === null ? l.y + 30 : th;
      s.apt = Math.max(s.apt, Math.min(th + cr, nt ? 112 : dm.heightRange.max - 12));
      var nd = th + cr - l.y;
      if (pl ? nd > (hb.d / Math.max(sp, 0.3)) * 0.3 : nd > 3) {
        sl = true;
        s.apob = T + 8;
        if (pl || nd > 24)
          for (var rl of [40, -40, 80, -80, 120, -120, 160]) {
            if (!ox(yw + rl)) {
              s.apv = { y: yw + rl, t: T + 60 };
              yw += rl;
              break;
            }
          }
      }
    }
  }
  var dy = s.apt - l.y;
  apyw(e, s, yw);
  if (pl) {
    stg(e, s, 0.85);
    s.my = 0;
    s.tx = 0;
    s.lu = 0;
    appt(s, cl(-dy * 1.2, -18, 14));
  } else {
    s.my = cl(dy / 8, -1, 1);
    s.mz = c == "gyrodyne" && s.tg < 1 ? 1 : sl || dy > 6 ? 0.15 : 0.85;
  }
}

var MVS = {
  aileron_roll: { n: 5, s: [["b", 20, 0, 18, 0]] },
  slow_roll: { n: 5, s: [["b", 60, 0, 6, 0]] },
  barrel_roll: { n: 10, s: [["b", 36, 4.472, 8.944, 0]] },
  loop: { n: 8, u: 24, s: [["b", 60, 6, 0, 0]] },
  immelmann: { n: 5, u: 24, s: [["b", 30, 6, 0, 0], ["b", 10, 0, 18, 0]] },
  split_s: { n: 36, s: [["b", 10, 0, 18, 0], ["b", 30, 6, 0, 0]] },
  cuban_eight: { n: 28, u: 24, s: [["b", 37, 6.081, 0, 0], ["b", 10, 0, 18, 0], ["b", 10, 0, 0, 0], ["b", 45, 6, 0, 0], ["b", 10, 0, 18, 0], ["b", 10, 0, 0, 0], ["b", 8, 5.625, 0, 0]] },
  hammerhead: { n: 30, u: 40, s: [["b", 15, 6, 0, 0], ["b", 20, 0, 0, 0], ["b", 18, 0, 0, 10, "p"], ["b", 20, 0, 0, 0], ["b", 15, 6, 0, 0]] },
  wingover: { n: 14, u: 20, s: [["w", 20, 3, 0, 35, 0, 60], ["w", 20, 3, 35, -25, 60, 80], ["w", 20, 3, -25, 0, 80, 0]] },
  chandelle: { n: 5, u: 24, s: [["w", 30, 3, 0, 30, 0, 45], ["w", 30, 3, 30, 25, 45, 0], ["w", 10, 0, 25, 5, 0, 0]] },
  knife_edge: { n: 5, h: 90 },
  inverted: { n: 5, h: 180 },
  vertical_climb: { n: 5, u: 45, s: [["b", 15, 6, 0, 0], ["b", 30, 0, 0, 0], ["b", 15, -6, 0, 0]] },
  vertical_descent: { n: 85, s: [["b", 15, -6, 0, 0], ["b", 30, 0, 0, 0], ["b", 15, 6, 0, 0]] },
  snap_roll: { n: 5, s: [["b", 12, 2, 30, 4]] },
  victory_roll: { n: 5, s: [["b", 40, 0, 18, 0]] },
  spin: { n: 70, s: [["w", 12, 0, 0, -50, 0, 30], ["w", 40, 18, -50, -55, 30, 30, "s"], ["w", 12, 0, -55, -30, 30, 0], ["w", 15, 0, -30, 0, 0, 0]] },
  tail_slide: { n: 40, u: 40, s: [["b", 15, 6, 0, 0], ["b", 25, 0, 0, 0, "d"], ["b", 15, 0, 0, 0, "r"], ["b", 18, -10, 0, 0, "p"], ["b", 15, 0, 0, 0], ["b", 15, 6, 0, 0]] },
};
function eul(O, s, q, cn) {
  var f = mv(O, v3(0, 0, 1)),
    u = mv(O, v3(0, 1, 0)),
    p = Math.asin(cl(-f.y, -1, 1)),
    a = Math.abs(Math.cos(p)) > 1e-4 ? Math.atan2(f.x, f.z) : rd(-q.y),
    ur = mv(mY(-a), u),
    r = Math.atan2(-ur.x, ur.y * Math.cos(p) + ur.z * Math.sin(p)),
    k = 180 / Math.PI,
    y1 = -a * k,
    p1 = p * k,
    r1 = r * k,
    d1 = Math.abs(wr(y1 - q.y)) + Math.abs(wr(p1 - q.p)) + Math.abs(wr(r1 - q.r)),
    d2 = Math.abs(wr(y1 + 180 - q.y)) + Math.abs(wr(180 - p1 - q.p)) + Math.abs(wr(r1 + 180 - q.r));
  if (d2 < d1 && !cn) {
    s.yaw = wr(y1 + 180);
    s.pit = wr(180 - p1);
    s.rol = wr(r1 + 180);
  } else {
    s.yaw = wr(y1);
    s.pit = p1;
    s.rol = wr(r1);
  }
  q.y = s.yaw;
  q.p = s.pit;
  q.r = s.rol;
}
function mvo(p) {
  var r = rdo(p),
    e = isA(r) ? r : null,
    s = e && gs(e);
  return e && s.d.cls == "airplane" && rdr(e)[0] && rdr(e)[0].id == p.id && !e.isOnGround ? e : null;
}
function mvm(p) {
  var e = mvo(p);
  if (!e) return say(p, { translate: "ia.mv.pilot" });
  var s = gs(e),
    f = new ActionFormData(),
    a = [];
  f.title({ translate: "ia.mv.title" });
  f.body({ translate: "ia.mv.body" });
  if (s.mvl && MVS[s.mvl] && !MVS[s.mvl].h) {
    f.button({ translate: "ia.mv.again", with: { rawtext: [{ translate: "ia.mv." + s.mvl }] } });
    a.push(s.mvl);
  }
  for (var k in MVS) {
    f.button(MVS[k].h ? { rawtext: [{ translate: "ia.mv." + k }, { text: s.hld == MVS[k].h ? " §2[ON]" : "" }] } : { translate: "ia.mv." + k });
    a.push(k);
  }
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined) return;
    mvb(p, a[r.selection]);
  });
}
function mvc(e, n, u) {
  var l = e.location,
    dm = e.dimension;
  try {
    var h = dm.getBlockFromRay(l, v3(0, -1, 0), { maxDistance: n, includeLiquidBlocks: true, includePassableBlocks: false });
    if (h) return n;
    if (u) {
      var h2 = dm.getBlockFromRay(v3(l.x, l.y + 2, l.z), v3(0, 1, 0), { maxDistance: u, includeLiquidBlocks: false, includePassableBlocks: false });
      if (h2 || l.y + u > dm.heightRange.max - 2) return -u;
    }
  } catch (x) { }
  return 0;
}
function mvb(p, k) {
  var e = mvo(p),
    M = MVS[k];
  if (!e || !M) return say(p, { translate: "ia.mv.pilot" });
  var s = gs(e);
  if (s.ap) return say(p, { translate: "ia.mv.autopilot" });
  if (s.dv || s.mv) return;
  if (ln(sv(s)) < 0.45) return say(p, { translate: "ia.mv.slow" });
  var c = mvc(e, M.n, M.u);
  if (c > 0) return say(p, { translate: "ia.mv.low", with: [String(c)] });
  if (c < 0) return say(p, { translate: "ia.mv.high", with: [String(-c)] });
  var g = M.s;
  if (M.h) {
    var to = s.hld == M.h ? 0 : M.h,
      dr = to - (s.hld || 0),
      n = Math.max(1, Math.round(Math.abs(dr) / 18));
    g = [["b", n, 0, dr / n, 0]];
    s.hld = 0;
    s.mvh = to;
  } else {
    s.mvl = k;
    s.mvh = s.hld || 0;
  }
  s.rol = s.hld || s.rol;
  s.mv = { k: k, s: g, i: 0, t: 0, O: rmx(s), v: Math.max(0.6, ln(sv(s))), yw: s.yaw, e: { y: s.yaw, p: s.pit, r: s.rol } };
  say(p, { rawtext: [{ text: "§b§l" }, { translate: "ia.mv." + k }] });
}
function mve(e, s, ok) {
  var m = s.mv;
  s.mv = null;
  eul(m.O, s, m.e, true);
  s.hld = ok ? s.mvh || 0 : 0;
  if (!ok) {
    s.rol = 0;
    for (var r of rdr(e)) if (isP(r)) say(r, { translate: "ia.mv.stopped" });
  }
  s.aly = e.location.y;
  s.prol = s.rol;
}
function mvt(e, s, rs) {
  var m = s.mv,
    g = m.s[m.i];
  if (!g) return mve(e, s, true);
  if (e.isOnGround || s.dv || !rs.length || !isP(rs[0])) return mve(e, s, false);
  if (g[0] == "b") m.O = mm(m.O, mm(mm(mX(rd(-g[2])), mY(rd(g[4] || 0))), mZ(rd(g[3]))));
  else {
    var u = (m.t + 1) / g[1],
      sm = u * u * (3 - 2 * u);
    m.yw += g[2];
    m.O = mm(mm(mY(rd(-m.yw)), mX(rd(-(g[3] + (g[4] - g[3]) * sm)))), mZ(rd(g[5] + (g[6] - g[5]) * sm)));
  }
  var f = mv(m.O, v3(0, 0, 1)),
    fl = g[0] == "b" ? g[5] : g[7];
  m.v = cl(m.v - 0.03 * f.y + 0.004 * s.tg - 0.002, 0.3, 1.6);
  if (fl == "d") m.v = Math.max(0.1, m.v * 0.9);
  var vl2 = fl == "p" ? sc(f, 0.05) : fl == "r" ? sc(f, -0.25) : fl == "s" ? ad(v3(0, -0.55, 0), sc(f, 0.15)) : sc(f, m.v),
    lv = ln(vl2),
    l = e.location;
  try {
    var h = e.dimension.getBlockFromRay(v3(l.x, l.y + 0.5, l.z), nm(vl2), { maxDistance: lv * 5 + 2, includeLiquidBlocks: true, includePassableBlocks: false });
    if (h) return mve(e, s, false);
  } catch (x) { }
  s.vx = vl2.x;
  s.vy = vl2.y;
  s.vz = vl2.z;
  eul(m.O, s, m.e);
  if (g[0] == "b") m.yw = s.yaw;
  if (++m.t >= g[1]) {
    m.i++;
    m.t = 0;
  }
}
function slm(p, e) {
  var s = gs(e),
    cn = inv(e),
    f = new ActionFormData(),
    a = [];
  if (!cn) return;
  f.title({ translate: "ia.panel.manage" });
  for (var ty in s.d.slots) {
    if (ty == "inventory") continue;
    for (var i of s.d.slots[ty]) {
      var it = cn.getItem(i);
      f.button({
        rawtext: [
          { text: "§8" + (i + 1) + " §r" },
          { translate: "immersive_aircraft.slot." + ty },
          { text: "§r: " },
          it
            ? { translate: it.localizationKey }
            : { translate: "ia.panel.empty" },
          { text: it && it.amount > 1 ? " x" + it.amount : "" },
        ],
      });
      a.push([ty, i]);
    }
  }
  f.button({ translate: "ia.panel.deposit" });
  a.push(["dep"]);
  f.button({ translate: "ia.panel.take_all" });
  a.push(["all"]);
  f.button({ translate: "ia.panel.back" });
  a.push(["bk"]);
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined || !e.isValid) return;
    var x = a[r.selection],
      pc = p.getComponent("minecraft:inventory").container,
      sl = p.selectedSlotIndex,
      hd = pc.getItem(sl);
    if (x[0] == "bk") {
      pan(p);
      return;
    }
    if (x[0] == "dep") {
      if (hd) {
        tcg(e, s, hd);
        pc.setItem(sl);
      }
      slm(p, e);
      return;
    }
    if (x[0] == "all") {
      var cs = [
        [
          cn,
          (s.d.slots.inventory || []).filter(function (i) {
            return i < cn.size;
          }),
        ],
      ],
        h = hcn(e, s);
      if (h) {
        var hs = [];
        for (var j = 0; j < hsz(e, s); j++) hs.push(j);
        cs.push([h, hs]);
      }
      for (var c2 of cs)
        for (var j2 of c2[1]) {
          var y = c2[0].getItem(j2);
          if (!y) continue;
          c2[0].setItem(j2, pc.addItem(y));
        }
      slm(p, e);
      return;
    }
    var ty = x[0],
      i = x[1],
      cur = cn.getItem(i),
      sn = usn(cn, s, i);
    if (hd && okk(ty, hd, s, sn)) {
      var mx = ty == "boiler" || ty == "booster" ? 64 : 1,
        n = Math.min(mx, hd.amount),
        y2 = hd.clone();
      y2.amount = n;
      cn.setItem(i, y2);
      if (hd.amount > n) {
        hd.amount -= n;
        pc.setItem(sl, hd);
        if (cur) {
          var lf = pc.addItem(cur);
          if (lf) p.dimension.spawnItem(lf, p.location);
        }
      } else pc.setItem(sl, cur);
    } else if (cur) cn.setItem(i, pc.addItem(cur));
    slm(p, e);
  });
}
var CTT = [
  ["ride", "textures/ia/items/parachute_system", ["board", "leave", "!para"]],
  ["plane", "textures/ia/items/biplane", ["throttle", "steer", "turn", "!aero"]],
  ["rotor", "textures/ia/items/gyrodyne", ["fly", "!climb", "!gyro"]],
  ["guns", "textures/ia/items/rotary_cannon", ["fire", "!lock", "!pick"]],
  ["care", "textures/ia/items/engine", ["add", "inv", "menu", "!boost"]],
];
function idv(p) {
  try {
    var m = p.inputInfo.lastInputModeUsed;
    return m == InputMode.Touch ? "touch" : m == InputMode.Gamepad ? "pad" : "kbm";
  } catch (x) {
    return "kbm";
  }
}
function ctl(p, bk) {
  var d = idv(p),
    f = new ActionFormData();
  f.title({ translate: "ia.controls.title" });
  f.body({ rawtext: [{ translate: "ia.ctl.intro" }, { text: "\n§7" }, { translate: "ia.ctl.dev." + d }] });
  for (var t of CTT) f.button({ translate: "ia.ctl.t." + t[0] }, t[1]);
  f.button({ translate: "ia.panel.back" });
  f.button({ translate: "ia.panel.close" });
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined) return;
    if (r.selection < CTT.length) ctp(p, bk, CTT[r.selection], d);
    else if (r.selection == CTT.length) (bk || pan)(p);
  });
}
function ctp(p, bk, t, d) {
  var rt = [];
  for (var l of t[2]) {
    if (rt.length) rt.push({ text: "\n\n" });
    rt.push({ translate: l[0] == "!" ? "ia.ctl.l." + l.slice(1) : "ia.ctl.l." + l + "." + d });
  }
  var f = new MessageFormData();
  f.title({ translate: "ia.ctl.t." + t[0] });
  f.body({ rawtext: rt });
  f.button1({ translate: "ia.panel.back" });
  f.button2({ translate: "ia.panel.close" });
  shw(f, p, function (r) {
    if (r.selection === 0) ctl(p, bk);
  });
}
function lbl(k) {
  return OPT.indexOf(k) >= 0
    ? {
      rawtext: [
        { translate: "option.immersive_aircraft." + k },
        { text: " §7(" + k + ")" },
      ],
    }
    : k;
}
function cfg(p) {
  if (p.commandPermissionLevel < CommandPermissionLevel.GameDirectors) {
    say(p, { translate: "ia.msg.no_permission" });
    return;
  }
  var c = gc(),
    bs = gps(),
    f = new ModalFormData();
  f.title({ translate: "ia.config.title" });
  for (var k of CB) f.toggle(lbl(k), { defaultValue: !!c[k] });
  for (var k2 of CN)
    f.textField(lbl(k2), String(CFD[k2]), { defaultValue: String(c[k2]) });
  for (var k3 of CJ)
    f.textField(lbl(k3), "{}", { defaultValue: JSON.stringify(c[k3]) });
  shw(f, p, function (r) {
    if (r.canceled || !r.formValues) return;
    var v = r.formValues,
      o = {},
      i = 0;
    for (var k of CB) o[k] = !!v[i++];
    for (var k2 of CN) {
      var n = parseFloat(v[i++]);
      o[k2] = isNaN(n) ? CFD[k2] : n;
    }
    for (var k3 of CJ) {
      try {
        o[k3] = JSON.parse(v[i++]);
      } catch (x) {
        o[k3] = CFD[k3];
      }
    }
    var ov = {};
    for (var k4 in o)
      if (JSON.stringify(o[k4]) != JSON.stringify(bs[k4])) ov[k4] = o[k4];
    w.setDynamicProperty("ia:cfg", JSON.stringify(ov));
    cc = null;
    say(p, { translate: "ia.msg.settings_saved" });
  });
}

function dvm(p) {
  var f = new ActionFormData(),
    a = ["cf", "rs", "pn", "ga", "gu", "x"];
  f.title({ translate: "ia.dev.title" });
  f.body({
    rawtext: [
      { translate: "ia.dev.body" },
      { text: "\n§7v" + VER.v + " " + VER.n },
    ],
  });
  f.button({ translate: "ia.dev.config" });
  f.button({ translate: "ia.dev.reset" });
  f.button({ translate: "ia.dev.panel" });
  f.button({ translate: "ia.dev.give_aircraft" });
  f.button({ translate: "ia.dev.give_parts" });
  f.button({ translate: "ia.panel.close" });
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined) return;
    var x = a[r.selection],
      pc = p.getComponent("minecraft:inventory").container;
    if (x == "cf") cfg(p);
    else if (x == "rs") {
      w.setDynamicProperty("ia:cfg", undefined);
      cc = null;
      say(p, { translate: "ia.msg.settings_saved" });
    } else if (x == "pn") pan(p);
    else if (x == "ga" || x == "gu") {
      var ids =
        x == "ga"
          ? Object.keys(AC).map(aii)
          : Object.keys(UPG).concat(Object.keys(WPI), ["ia:aircraft_settings", "ia:mixtape", "ia:logbook", "ia:cargo_crate", "ia:flare_gun", "ia:pilot_helmet", "ia:pilot_jacket", "ia:pilot_trousers", "ia:pilot_boots"]);
      for (var id of ids) {
        var lf = pc.addItem(new IS(id, 1));
        if (lf) p.dimension.spawnItem(lf, p.location);
      }
    }
  });
}

function lor(it, n) {
  var id = it.typeId,
    k = aik(id) || id.slice(3),
    o = [];
  if (AC[k]) {
    o.push({
      rawtext: [
        { text: "§7§o" },
        { translate: "item.immersive_aircraft." + k + ".description" },
      ],
    });
    if (n)
      o.push({
        rawtext: [
          { text: "§7" },
          {
            translate: "immersive_aircraft.tooltip.inventory",
            with: [String(n)],
          },
        ],
      });
  } else if (WPI[id]) {
    o.push({
      rawtext: [
        { text: "§7" },
        { translate: "item.immersive_aircraft.item.weapon" },
      ],
    });
    o.push({
      rawtext: [
        { text: "§7§o" },
        { translate: "item.immersive_aircraft." + k + ".description" },
      ],
    });
  } else if (UPG[id]) {
    o.push({
      rawtext: [
        { text: "§7" },
        { translate: "item.immersive_aircraft.item.upgrade" },
      ],
    });
    for (var st in UPG[id]) {
      if (UFL[st]) continue;
      var v = UPG[id][st],
        pc = Math.round(v * 100);
      o.push({
        rawtext: [
          { text: v * (SPOS[st] ? 1 : -1) > 0 ? "§a" : "§c" },
          {
            translate: "immersive_aircraft.upgrade." + st.toLowerCase(),
            with: [(pc >= 0 ? "+" : "") + pc],
          },
        ],
      });
    }
    if (!JUP[k])
      o.push({
        rawtext: [
          { text: "§7§o" },
          { translate: "item.immersive_aircraft." + k + ".description" },
        ],
      });
  } else if (id == "ia:mixtape" && msc(it)) {
    for (var tr of dsk(it)) o.push({ rawtext: [{ text: "§7" }, tln(tr)] });
  } else if (id == "ia:aircraft_finder" || id == "ia:aircraft_settings" || id == "ia:mixtape" || id == "ia:logbook" || id == "ia:cargo_crate" || id == "ia:flare_gun" || id.indexOf("ia:pilot_") == 0)
    o.push({
      rawtext: [
        { text: "§7§o" },
        { translate: "item.immersive_aircraft." + k + ".description" },
      ],
    });
  else return false;
  it.setLore(o);
  return true;
}
var UFL = { armorPiercing: 1, explosiveRounds: 1, incendiary: 1, bombBay: 1, gunnerStations: 1, cargoHooks: 1, parachutes: 1, searchlight: 1, stereo: 1, smokes: 1, duster: 1, camp: 1, canopy: 1, towHook: 1, heater: 1, ladder: 1, fireworks: 1 },
  JUP = { enhanced_propeller: 1, eco_engine: 1, nether_engine: 1, steel_boiler: 1, industrial_gears: 1, sturdy_pipes: 1, gyroscope: 1, gyroscope_hud: 1, gyroscope_dials: 1, hull_reinforcement: 1, improved_landing_gear: 1 };
function lks(it) {
  var o = [];
  try {
    JSON.stringify(it.getRawLore(), function (k, v) {
      if (k == "translate" || k == "text") o.push(v);
      return v;
    });
  } catch (x) { }
  return o.join("|");
}
function rlo(p, c, i, x) {
  var kk = p.id + ":" + i + ":" + x.typeId,
    t0 = LRF.get(kk),
    n0 = x.getRawLore().length;
  if (n0 && t0 !== undefined && T - t0 < 40) return;
  var o = lks(x);
  if (!lor(x, nn(x))) return;
  if (n0 && lks(x) == o) return;
  if (n0) LRF.set(kk, T);
  if (LRF.size > 4000) LRF.clear();
  c.setItem(i, x);
}
function rla(p) {
  var c = p.getComponent("minecraft:inventory").container;
  for (var i = 0; i < c.size; i++) {
    var x = c.getItem(i);
    if (x && x.typeId.startsWith("ia:") && !ukey(x)) rlo(p, c, i, AC[x.typeId.slice(3)] ? lgi(c, i, x) : x);
  }
}
function nn(it) {
  return it.maxAmount == 1 ? it.getDynamicProperty("ia:n") || 0 : 0;
}
function plc(p, pos, it) {
  var k = aik(it.typeId),
    d = AC[k],
    dm = p.dimension;
  var bl = frb(dm, pos, d.size[0], d.size[1]);
  if (bl) {
    var up = v3(pos.x, pos.y + 1, pos.z);
    if (!frb(dm, up, d.size[0], d.size[1])) pos = up;
    else {
      say(p, {
        rawtext: [
          { text: "§c" },
          { translate: "immersive_aircraft.tooltip.no_space" },
          {
            text:
              " §7(" +
              bl.typeId.replace("minecraft:", "") +
              " @ " +
              bl.location.x +
              " " +
              bl.location.y +
              " " +
              bl.location.z +
              ")",
          },
        ],
      });
      return;
    }
  }
  var e = dm.spawnEntity("ia:" + k, pos),
    yw = p.getRotation().y;
  e.setRotation({ x: 0, y: yw });
  var s = gs(e);
  s.yaw = yw;
  e.setDynamicProperty("ia:ow", p.id);
  e.setDynamicProperty("ia:on", p.name);
  if (it.nameTag) e.setDynamicProperty("ia:name", it.nameTag);
  var dc = idc(it);
  if (dc == 15517836) dc = -1;
  s.dye = dc;
  e.setDynamicProperty("ia:dye", dc);
  L.add(e.id);
  ust(e, s, it);
  if (p.getGameMode() != GameMode.Creative) {
    var pc = p.getComponent("minecraft:inventory").container,
      sl = p.selectedSlotIndex,
      x = pc.getItem(sl);
    if (x && x.typeId == it.typeId) {
      if (x.amount > 1) {
        x.amount--;
        pc.setItem(sl, x);
      } else pc.setItem(sl);
    }
  }
}
function stp(e, s, l) {
  var hv = Math.sqrt(s.lm.x * s.lm.x + s.lm.z * s.lm.z);
  if (hv < 0.02) return false;
  var dx = s.lm.x / hv,
    dz = s.lm.z / hv,
    r = s.d.size[0] / 2 + 0.35,
    dm = e.dimension,
    by = Math.floor(l.y + 0.01),
    fx = l.x + dx * r,
    fz = l.z + dz * r,
    b0 = gbl(dm, v3(fx, by, fz)),
    b1 = gbl(dm, v3(fx, by + 1, fz)),
    b2 = gbl(dm, v3(fx, by + 2, fz));
  if (!b0 || b0.isAir || b0.isLiquid || pas(b0.typeId)) return false;
  if (!b1 || !(b1.isAir || b1.isLiquid || pas(b1.typeId))) return false;
  if (b2 && !(b2.isAir || b2.isLiquid || pas(b2.typeId))) return false;
  s.vy = Math.max(s.vy, 0.32);
  s.hop = 10;
  s.hpy = by + 1.05;
  return true;
}
function frb(dm, p, wd, ht) {
  var h = wd / 2;
  for (var x = Math.floor(p.x - h + 1e-3); x <= Math.floor(p.x + h - 1e-3); x++)
    for (var y = Math.floor(p.y + 1e-3); y <= Math.floor(p.y + ht - 1e-3); y++)
      for (
        var z = Math.floor(p.z - h + 1e-3);
        z <= Math.floor(p.z + h - 1e-3);
        z++
      ) {
        var b = gbl(dm, v3(x, y, z));
        if (b && !b.isAir && !b.isLiquid && !pas(b.typeId)) return b;
      }
  return null;
}
var FO = {
  Up: [0, 1, 0],
  Down: [0, -1, 0],
  North: [0, 0, -1],
  South: [0, 0, 1],
  West: [-1, 0, 0],
  East: [1, 0, 0],
};
function hlp(b, f) {
  var l = b.location;
  if (Math.abs(f.x) <= 1.01 && Math.abs(f.y) <= 1.01 && Math.abs(f.z) <= 1.01)
    return v3(l.x + f.x, l.y + f.y, l.z + f.z);
  return v3(f.x, f.y, f.z);
}
function ppl(b, fc) {
  var o = FO[fc] || FO.Up,
    l = b.location;
  return v3(l.x + o[0] + 0.5, l.y + o[1], l.z + o[2] + 0.5);
}
function fre(dm, p, wd, ht) {
  var h = wd / 2;
  for (var x = Math.floor(p.x - h + 1e-3); x <= Math.floor(p.x + h - 1e-3); x++)
    for (var y = Math.floor(p.y + 1e-3); y <= Math.floor(p.y + ht - 1e-3); y++)
      for (
        var z = Math.floor(p.z - h + 1e-3);
        z <= Math.floor(p.z + h - 1e-3);
        z++
      ) {
        var b = gbl(dm, v3(x, y, z));
        if (b && !b.isAir && !b.isLiquid && !pas(b.typeId)) return false;
      }
  return true;
}
function plr(p, it) {
  var h = p.getBlockFromViewDirection({
    maxDistance: 5,
    includeLiquidBlocks: true,
    includePassableBlocks: false,
  });
  if (!h) {
    say(p, {
      rawtext: [
        { text: "§c" },
        { translate: "immersive_aircraft.tooltip.no_target" },
      ],
    });
    return;
  }
  plc(p, ppl(h.block, h.face), it);
}
function vdm(e) {
  var v = gc().validDimensions || {},
    k = e.dimension.id;
  return v[k] === undefined ? true : !!v[k];
}
function scn() {
  for (var dn of ["overworld", "nether", "the_end"]) {
    var dm = w.getDimension(dn);
    for (var e of dm.getEntities({ families: ["ia_aircraft"] })) L.add(e.id);
    for (var b of dm.getEntities({ type: "ia:bullet" }))
      if (
        !BU.some(function (x) {
          return x.e.id == b.id;
        })
      )
        b.remove();
    for (var t of dm.getEntities({ type: "ia:tiny_tnt" }))
      if (
        !TN.some(function (x) {
          return x.e.id == t.id;
        })
      )
        TN.push({
          e: t,
          vx: 0,
          vy: 0,
          vz: 0,
          f: t.getProperty("ia:fuse") || 80,
          pl: null,
        });
  }
}

w.beforeEvents.itemUse.subscribe(function (ev) {
  var it = ev.itemStack,
    p = ev.source;
  if (!it) return;
  if (it.typeId == "ia:aircraft_settings") {
    ev.cancel = true;
    var q0 = pst(p);
    if (q0.lp == T) return;
    q0.lp = T;
    sy.run(function () {
      if (p.isValid) smn(p);
    });
    return;
  }
  if (aik(it.typeId)) {
    ev.cancel = true;
    var q = pst(p);
    if (q.lp == T) return;
    q.lp = T;
    var c2 = it.clone();
    sy.run(function () {
      plr(p, c2);
    });
    return;
  }
  if (it.typeId == "minecraft:firework_rocket") {
    var r = rdo(p);
    if (r && isA(r)) {
      ev.cancel = true;
      sy.run(function () {
        if (!r.isValid) return;
        var s = gs(r);
        if (cbo(r, s)) {
          bst(r, s);
          p.dimension.playSound("firework.launch", p.location);
        } else say(p, { translate: "immersive_aircraft.slot.booster" });
      });
    }
    return;
  }
  var r3 = rdo(p);
  if (it.typeId == "ia:aircraft_finder") {
    if (r3 && isA(r3)) {
      ev.cancel = true;
      var q3 = pst(p);
      if (q3.lp == T) return;
      q3.lp = T;
      sy.run(function () {
        if (r3.isValid && p.isValid) pan(p, r3);
      });
    }
    return;
  }
  if (r3 && isA(r3) && msc(it) && sto(gs(r3))) {
    ev.cancel = true;
    var q5 = pst(p);
    if (q5.lp == T) return;
    q5.lp = T;
    sy.run(function () {
      if (r3.isValid && p.isValid) sin(r3, gs(r3), p);
    });
    return;
  }
  if (it.typeId == "ia:logbook" || it.typeId == "ia:cargo_crate" || it.typeId == "ia:flare_gun") {
    ev.cancel = true;
    var q8 = pst(p),
      k8 = it.typeId;
    if (q8.lp == T || (k8 == "ia:flare_gun" && T - (q8.flt || -99) < 20)) return;
    q8.lp = T;
    if (k8 == "ia:flare_gun") q8.flt = T;
    sy.run(function () {
      if (!p.isValid) return;
      if (k8 == "ia:logbook") lgm(p, 0);
      else if (k8 == "ia:flare_gun") flf(p);
      else if (r3 && isA(r3) && r3.isValid) crm(p, r3);
      else say(p, { translate: "ia.cr.fly" });
    });
    return;
  }
  if (it.typeId == "ia:mixtape") {
    ev.cancel = true;
    var q6 = pst(p);
    if (q6.lp == T) return;
    q6.lp = T;
    sy.run(function () {
      if (p.isValid) mxt(p);
    });
    return;
  }
  if (r3 && isA(r3) && !nfi(it)) wus(p, true);
});
var NFU =
  /potion|bow$|trident|shield|spyglass|ender_pearl|ender_eye|snowball|egg$|experience_bottle|fishing_rod|goat_horn|fire_charge|wind_charge|bucket|bottle|map$|totem|brush|carrot_on_a_stick|warped_fungus_on_a_stick/;
function nfi(it) {
  var id = it.typeId;
  if (id.indexOf("ia:") == 0) return id == "ia:aircraft_finder" || id == "ia:aircraft_settings" || id == "ia:mixtape" || id == "ia:logbook" || id == "ia:cargo_crate" || id == "ia:flare_gun";
  try {
    if (it.getComponent("minecraft:food")) return true;
  } catch (x) { }
  return NFU.test(id);
}
function jfi(p) {
  try {
    var ii = p.inputInfo;
    return (
      ii.lastInputModeUsed != InputMode.Touch &&
      ii.getButtonState(InputButton.Jump) == ButtonState.Pressed
    );
  } catch (x) {
    return false;
  }
}
function wus(p, u) {
  var q = pst(p),
    ng = T - (q.uw || -99) > 8;
  if (ng) q.sw = T;
  if (u) q.us = q.sw;
  if (ftg(p)) {
    if (ng) {
      q.fl = !q.fl;
      q.fu = T + 1;
      try {
        p.playSound(q.fl ? "random.click" : "note.hat", { pitch: q.fl ? 1.2 : 0.8, volume: 0.6 });
      } catch (x) { }
    }
  } else q.fu = T + 6;
  q.uw = T;
}
function ftg(p) {
  var q = pst(p);
  if (q.fm === undefined) q.fm = p.getDynamicProperty("ia:fm") || 0;
  return q.fm ? q.fm == 2 : tch(p);
}
function ptl(p) {
  var q = pst(p);
  if (q.tl === undefined) q.tl = p.getDynamicProperty("ia:tl") === true;
  return q.tl;
}
function rtx(p, q) {
  if (q.tp === undefined && q.tr === undefined) return;
  q.tp = q.tr = undefined;
  try {
    p.playAnimation("animation.ia.rider.pitch_p0", { blendOutTime: 0.15, stopExpression: "!q.is_riding", controller: "ia_tilt_pitch" });
    p.playAnimation("animation.ia.rider.roll_p0", { blendOutTime: 0.15, stopExpression: "!q.is_riding", controller: "ia_tilt_roll" });
  } catch (x) { }
}
function wls(p, e, s) {
  var rs = rdr(e),
    o = [];
  for (var k in s.wp) {
    var W = s.wp[k],
      g = gun(rs, W.off);
    if (W.t != "ap" && g && g.id == p.id && o.indexOf(W.id) < 0) o.push(W.id);
  }
  return o;
}
function wsl(p, e, s) {
  var q = pst(p);
  if (q.ws === undefined) q.ws = p.getDynamicProperty("ia:ws") || "";
  if (!q.ws) return null;
  for (var k in s.wp) if (s.wp[k].id == q.ws) return q.ws;
  return null;
}
function wnm(p, e, s) {
  var x = wsl(p, e, s);
  return x ? { translate: "item.ia:" + x.slice(3) } : { translate: "ia.set.weapons.all" };
}
function wam(e, s, id) {
  var n = 0;
  for (var k in s.wp) if (s.wp[k].id == id) for (var q of s.wp[k].ls) n += Math.max(0, q.ammo);
  return n;
}
function wpk(p, e) {
  if (!e || !e.isValid) return;
  var s = gs(e),
    ids = wls(p, e, s),
    cur = wsl(p, e, s),
    q = pst(p),
    f = new ActionFormData();
  f.title({ translate: "ia.set.weapons" });
  f.button({ rawtext: [{ text: cur ? "" : "§2> " }, { translate: "ia.set.weapons.all" }] });
  for (var id of ids)
    f.button({ rawtext: [{ text: cur == id ? "§2> " : "" }, { translate: "item.ia:" + id.slice(3) }, { text: " §8(" + wam(e, s, id) + ")" }] });
  shw(f, p, function (r) {
    if (r.canceled || r.selection === undefined) return;
    q.ws = r.selection ? ids[r.selection - 1] : "";
    p.setDynamicProperty("ia:ws", q.ws);
    say(p, { rawtext: [{ translate: "ia.set.firing" }, { text: ": §f" }, wnm(p, e, s)] });
  });
}
function ejc(p) {
  var r = rdo(p);
  if (!isA(r)) return;
  var s = gs(r);
  if (!(s.u.parachutes > 1.5)) return;
  dsm(r, s, p);
  pst(p).ej = T;
}
var CH = [];
function pcs(p) {
  var c = null,
    l = p.location;
  try {
    c = p.dimension.spawnEntity("ia:parachute", v3(l.x, l.y + 0.3, l.z));
  } catch (x) { }
  var rd = c && c.getComponent("minecraft:rideable"),
    ok = false;
  try {
    ok = !!(rd && rd.addRider(p));
  } catch (x) { }
  if (!ok) {
    try {
      if (c) c.remove();
      p.addEffect("slow_falling", 600, { showParticles: false });
      p.applyKnockback({ x: 0, z: 0 }, 1.1);
    } catch (x) { }
    return;
  }
  try {
    c.setRotation({ x: 0, y: p.getRotation().y });
  } catch (x) { }
  CH.push({ e: c, t: 0, vx: 0, vy: 0.55, vz: 0 });
  p.inputPermissions.setPermissionCategory(IPC.Dismount, false);
  try {
    p.playAnimation("animation.ia.rider.chute", { blendOutTime: 0.2, stopExpression: "!q.is_riding", controller: "ia_chute" });
  } catch (x) { }
}
function tcs() {
  if (T % 40 == 0)
    for (var dn of ["overworld", "nether", "the_end"])
      for (var c2 of w.getDimension(dn).getEntities({ type: "ia:parachute" }))
        if (!CH.some(function (h) {
          return h.e.id == c2.id;
        }))
          CH.push({ e: c2, t: 6, vx: 0, vy: -0.13, vz: 0 });
  for (var i = CH.length - 1; i >= 0; i--) {
    var h = CH[i],
      c = h.e;
    if (!c.isValid) {
      CH.splice(i, 1);
      continue;
    }
    h.t++;
    var rd = c.getComponent("minecraft:rideable"),
      p = rd ? rd.getRiders().find(isP) : undefined;
    if (!p) {
      if (h.t > 5) {
        c.remove();
        CH.splice(i, 1);
      }
      continue;
    }
    if (h.t > 4 && (c.isOnGround || c.isInWater || h.t > 3600)) {
      try {
        rd.ejectRider(p);
      } catch (x) { }
      p.inputPermissions.setPermissionCategory(IPC.Dismount, true);
      c.dimension.playSound("armor.equip_leather", c.location);
      c.remove();
      CH.splice(i, 1);
      continue;
    }
    var mv = { x: 0, y: 0 };
    try {
      mv = p.inputInfo.getMovementVector();
    } catch (x) { }
    var yw = (p.getRotation().y * Math.PI) / 180,
      fx = -Math.sin(yw),
      fz = Math.cos(yw);
    h.vy = Math.max(h.vy - 0.05, -0.13);
    h.vx += ((fx * mv.y + fz * mv.x) * 0.16 - h.vx) * 0.1;
    h.vz += ((fz * mv.y - fx * mv.x) * 0.16 - h.vz) * 0.1;
    var cv = c.getVelocity();
    c.applyImpulse(v3(h.vx - cv.x, h.vy - cv.y, h.vz - cv.z));
    try {
      c.setRotation({ x: 0, y: p.getRotation().y });
    } catch (x) { }
  }
}
function smn(p) {
  var r = rdo(p),
    e = isA(r) ? r : null,
    f = new ActionFormData(),
    a = [];
  f.title({ translate: "ia.set.title" });
  f.body({ translate: "ia.set.body" });
  if (e && gs(e).u.parachutes > 1.5 && !e.isOnGround) {
    f.button({ rawtext: [{ text: "§4§l" }, { translate: "ia.set.eject" }] });
    a.push("ej");
  }
  if (e && wls(p, e, gs(e)).length) {
    f.button({ rawtext: [{ translate: "ia.set.weapons" }, { text: ": §2" }, wnm(p, e, gs(e))] });
    a.push("w");
  }
  if (e && ghz(p, e)) {
    f.button({ rawtext: [{ text: "§1§l" }, { translate: "ia.gr.title" }] });
    a.push("gr");
  }
  if (e && sto(gs(e))) {
    f.button({ rawtext: [{ text: "§5§l" }, { translate: "item.ia:stereo" }] });
    a.push("sr");
  }
  if (mvo(p)) {
    f.button({ rawtext: [{ text: "§9§l" }, { translate: "ia.mv.title" }] });
    a.push("mv");
  }
  f.button({ translate: "ia.set.mine" });
  a.push("m");
  f.button({ translate: "ia.panel.controls" });
  a.push("c");
  if (p.commandPermissionLevel >= CommandPermissionLevel.GameDirectors) {
    f.button({ translate: "ia.panel.config" });
    a.push("cf");
  }
  f.button({ translate: "ia.panel.close" });
  a.push("x");
  shw(f, p, function (rr) {
    if (rr.canceled || rr.selection === undefined) return;
    var x = a[rr.selection];
    if (x == "ej") ejc(p);
    else if (x == "w") wpk(p, e);
    else if (x == "sr") stm(p, e);
    else if (x == "gr") gem(p, e);
    else if (x == "mv") mvm(p);
    else if (x == "m") sme(p);
    else if (x == "c") ctl(p, smn);
    else if (x == "cf") cfg(p);
  });
}
function sme(p) {
  var q = pst(p),
    f = new ModalFormData();
  f.title({ translate: "ia.set.mine" });
  f.dropdown({ translate: "ia.set.fire" }, [{ translate: "ia.set.fire.hold" }, { translate: "ia.set.fire.toggle" }], { defaultValueIndex: ftg(p) ? 1 : 0 });
  f.toggle({ translate: "ia.set.look" }, { defaultValue: lst(q) });
  f.toggle({ translate: "ia.set.fx" }, { defaultValue: pfx(p) });
  f.toggle({ translate: "ia.set.cam" }, { defaultValue: pcm(p) });
  f.toggle({ translate: "ia.set.tilt" }, { defaultValue: ptl(p) });
  shw(f, p, function (r) {
    if (r.canceled || !r.formValues) return;
    var v = r.formValues,
      me = isA(rdo(p));
    q.fm = v[0] == 1 ? 2 : 1;
    p.setDynamicProperty("ia:fm", q.fm);
    if (q.fm != 2) q.fl = false;
    q.mf = !!v[1];
    p.setDynamicProperty("ia:mf", q.mf);
    p.setDynamicProperty("ia:fx", !!v[2]);
    if (!v[2] && q.fov) {
      q.fov = 0;
      p.runCommand("camera @s fov_clear");
    }
    p.setDynamicProperty("ia:cam", !!v[3]);
    if (me && !q.sc) {
      if (v[3] && !q.cam) {
        p.camera.setCamera("minecraft:third_person");
        q.cam = true;
      } else if (!v[3] && q.cam) {
        p.camera.clear();
        q.cam = false;
      }
    }
    q.tl = !!v[4];
    p.setDynamicProperty("ia:tl", q.tl);
    if (!q.tl) rtx(p, q);
    say(p, { translate: "ia.set.saved" });
  });
}
w.beforeEvents.playerInteractWithBlock.subscribe(function (ev) {
  var it = ev.itemStack,
    p = ev.player;
  if (!it && isA(rdo(p))) {
    ev.cancel = true;
    wus(p, true);
    return;
  }
  if (!it || !aik(it.typeId)) return;
  ev.cancel = true;
  if (!ev.isFirstEvent) return;
  var q = pst(p);
  if (q.lp == T) return;
  q.lp = T;
  var pos = ppl(ev.block, ev.blockFace),
    c2 = it.clone();
  sy.run(function () {
    plc(p, pos, c2);
  });
});
w.beforeEvents.playerInteractWithEntity.subscribe(function (ev) {
  var e = ev.target,
    p = ev.player;
  if (!isA(e)) return;
  var s = gs(e),
    c = gc(),
    rs = rdr(e),
    me = rs.some(function (x) {
      return x.id == p.id;
    });
  var it = ev.itemStack;
  if (!me && blk(p, e)) {
    ev.cancel = true;
    sy.run(function () {
      if (e.isValid && p.isValid) lkm(p, e);
    });
    return;
  }
  if (it && it.typeId == "ia:aircraft_finder") {
    ev.cancel = true;
    sy.run(function () {
      if (e.isValid && p.isValid) bnd(p, e);
    });
    return;
  }
  if (it && msc(it) && sto(s)) {
    ev.cancel = true;
    var q7 = pst(p);
    if (q7.lp == T) return;
    q7.lp = T;
    sy.run(function () {
      if (e.isValid && p.isValid) sin(e, s, p);
    });
    return;
  }
  if (me) {
    ev.cancel = true;
    wus(p, true);
    return;
  }
  if (it && cani(e, s, it, !p.isSneaking)) {
    ev.cancel = true;
    var nf = !p.isSneaking;
    sy.run(function () {
      if (e.isValid) ins(e, s, p, nf);
    });
    return;
  }
  if (s.hp >= 1 && p.isSneaking) {
    if (rs.length) {
      ev.cancel = true;
      var x = rs[0];
      sy.run(function () {
        var rr = e.getComponent("minecraft:rideable");
        if (rr) rr.ejectRider(x);
      });
    }
    return;
  }
  if (s.hp < 1 && (p.isSneaking || !c.requireShiftForRepair) && !me) {
    ev.cancel = true;
    sy.run(function () {
      rep(e, s, p);
    });
    return;
  }
  if (!vdm(e)) {
    ev.cancel = true;
    sy.run(function () {
      say(p, { translate: "immersive_aircraft.invalid_dimension" });
    });
  }
});
w.beforeEvents.entityHurt.subscribe(function (ev) {
  var e = ev.hurtEntity;
  if (isP(e)) {
    if (XQ.length && cxp(e, ev.damageSource.cause)) ev.cancel = true;
    return;
  }
  if (!isA(e)) return;
  ev.cancel = true;
  var ds = ev.damageSource,
    cs = ds.cause,
    hp = ds.damagingEntity,
    s9 = M.get(e.id);
  if (s9 && s9.dv == 2 && FIR.indexOf(cs + "") >= 0) return;
  if ((cs == EDC.blockExplosion || cs == EDC.entityExplosion) && XQ.length && cxa(e)) return;
  if (
    isP(hp) &&
    rdr(e).some(function (x) {
      return x.id == hp.id;
    })
  ) {
    sy.run(function () {
      if (hp.isValid) wus(hp);
    });
    return;
  }
  if (isP(hp) && hp.isSneaking) {
    var q = pst(hp);
    if (q.lp == T) return;
    q.lp = T;
    sy.run(function () {
      if (e.isValid && hp.isValid) pan(hp, e);
    });
    return;
  }
  if (
    cs == EDC.lava ||
    cs == EDC.fall ||
    cs == EDC.flyIntoWall ||
    cs == EDC.suffocation ||
    cs == EDC.drowning
  )
    return;
  if (isP(hp) && !ds.damagingProjectile && blk(hp, e) && hp.getGameMode() != GameMode.Creative) return;
  var src = {
    cause: cs,
    damagingEntity: ds.damagingEntity,
    damagingProjectile: ds.damagingProjectile,
  },
    a = ev.damage;
  sy.run(function () {
    if (e.isValid) hrt(e, gs(e), a, src);
  });
});
w.afterEvents.playerSwingStart.subscribe(function (ev) {
  var p = ev.player;
  if (!isA(rdo(p))) return;
  var sw = ev.swingSource;
  if (
    sw == EntitySwingSource.UseItem ||
    sw == EntitySwingSource.DropItem ||
    sw == EntitySwingSource.ThrowItem
  )
    return;
  wus(p);
});
w.afterEvents.entityHitBlock.subscribe(function (ev) {
  var p = ev.damagingEntity;
  if (isP(p) && isA(rdo(p))) wus(p);
});
w.afterEvents.entityHitEntity.subscribe(function (ev) {
  var p = ev.damagingEntity;
  if (isP(p) && ev.hitEntity && ev.hitEntity.typeId == "ia:crate") {
    if (ev.hitEntity.isValid) crb(ev.hitEntity);
    return;
  }
  if (isP(p) && isA(rdo(p))) wus(p);
});
w.beforeEvents.playerBreakBlock.subscribe(function (ev) {
  var t = ev.block.typeId;
  if (t != "minecraft:bed" && t != "minecraft:campfire") return;
  var b = ev.block.location,
    d = ev.block.dimension.id,
    c = cmg().find(function (x) {
      return x.d == d && x.y == b.y && ((x.z == b.z && (x.x == b.x || x.x + 1 == b.x)) || (x.x == b.x && x.z + 2 == b.z));
    });
  if (!c) return;
  ev.cancel = true;
  sy.run(function () {
    cmr(c);
  });
});
w.afterEvents.entityContainerClosed.subscribe(function (ev) {
  var e = ev.entity;
  if (!isA(e)) return;
  var s = gs(e);
  s.co = Math.max(0, (s.co || 0) - 1);
  vld(e, s);
});
w.afterEvents.entityContainerOpened.subscribe(function (ev) {
  var e = ev.entity;
  if (!isA(e)) return;
  var s = gs(e);
  s.co = (s.co || 0) + 1;
  uik(e, s);
});
w.afterEvents.entitySpawn.subscribe(function (ev) {
  if (isA(ev.entity)) L.add(ev.entity.id);
});
w.afterEvents.entityLoad.subscribe(function (ev) {
  if (isA(ev.entity)) L.add(ev.entity.id);
});
w.afterEvents.entityRemove.subscribe(function (ev) {
  M.delete(ev.removedEntityId);
  L.delete(ev.removedEntityId);
});
w.afterEvents.weatherChange.subscribe(function (ev) {
  WX[ev.dimension] = ev.newWeather;
});
w.afterEvents.playerSpawn.subscribe(function (ev) {
  var p = ev.player,
    q = pst(p);
  p.inputPermissions.setPermissionCategory(IPC.Dismount, true);
  q.rid = null;
  sco2(p, SCOFF);
  if (q.cam || q.sc || p.getDynamicProperty("ia:cs")) rcv(p, q);
  if (!p.getDynamicProperty("ia:gs"))
    sy.runTimeout(function () {
      if (!p.isValid || p.getDynamicProperty("ia:gs")) return;
      try {
        var lo = p.getComponent("minecraft:inventory").container.addItem(new IS("ia:aircraft_settings", 1));
        if (lo) p.dimension.spawnItem(lo, p.location);
        p.setDynamicProperty("ia:gs", true);
      } catch (x) { }
    }, 60);
  sy.runTimeout(function () {
    if (p.isValid) rla(p);
  }, 20);
});
function rcv(p, q) {
  try {
    p.camera.clear();
  } catch (x) { }
  try {
    p.runCommand("camera @s fov_clear");
  } catch (x) { }
  q.cam = false;
  q.sc = false;
  q.fov = 0;
  p.inputPermissions.setPermissionCategory(IPC.Dismount, true);
  sco2(p, SCOFF);
  p.setDynamicProperty("ia:cs", undefined);
}
function rvc(p) {
  var r = rdo(p);
  if (isA(r)) {
    var rr = r.getComponent("minecraft:rideable");
    if (rr) rr.ejectRider(p);
  }
  rcv(p, pst(p));
  p.sendMessage({ translate: "ia.recover.done" });
}
w.afterEvents.playerInventoryItemChange.subscribe(function (ev) {
  var it = ev.itemStack;
  if (!it || !it.typeId.startsWith("ia:")) return;
  var c = ev.player.getComponent("minecraft:inventory").container;
  if (ukey(it)) {
    c.setItem(ev.slot);
    return;
  }
  var x = c.getItem(ev.slot);
  if (!x || x.typeId != it.typeId) return;
  if (AC[x.typeId.slice(3)]) x = lgi(c, ev.slot, x);
  rlo(ev.player, c, ev.slot, x);
});
sy.beforeEvents.startup.subscribe(function (ev) {
  var r = ev.customCommandRegistry;
  r.registerCommand(
    {
      name: "ia:dev",
      description: "Immersive Aircraft developer tools",
      permissionLevel: CommandPermissionLevel.GameDirectors,
      cheatsRequired: true,
    },
    function (o) {
      var p = o.sourceEntity;
      if (isP(p))
        sy.run(function () {
          dvm(p);
        });
      return { status: CustomCommandStatus.Success };
    },
  );
  r.registerCommand(
    {
      name: "ia:recover",
      description: "Reset your camera and controls after flying",
      permissionLevel: CommandPermissionLevel.Any,
      cheatsRequired: false,
    },
    function (o) {
      var p = o.sourceEntity;
      if (isP(p))
        sy.run(function () {
          if (p.isValid) rvc(p);
        });
      return { status: CustomCommandStatus.Success };
    },
  );
});
sy.runInterval(function () {
  T++;
  if (T == 2) {
    sob();
    console.warn("");
  }
  if (T % 40 == 0) cc = null;
  if (T % 20 == 1) scn();
  while (XQ.length && T - XQ[0].t > 3) XQ.shift();
  AL = [];
  for (var id of Array.from(L)) {
    var e = w.getEntity(id);
    if (!e || !e.isValid) {
      L.delete(id);
      continue;
    }
    try {
      var s0 = gs(e);
      pkt(e, s0);
      tk(e, s0);
      if (e.isValid && T % 5 == 0) tst(e, s0);
      if (e.isValid && T % 5 == 0) sfb(e, s0);
      if (e.isValid) tgx(e, s0);
      if (e.isValid) AL.push(ahc(e, s0));
    } catch (x) {
      if (T % 200 == 0) console.warn("[ia] " + x);
    }
  }
  tbu();
  ttn();
  tor();
  tdb();
  twf();
  tgy();
  tcs();
  for (var p of w.getAllPlayers()) ptk(p);
}, 1);
