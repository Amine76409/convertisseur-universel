// Copie de units.json, pour que la page marche aussi en double-cliquant sur index.html.
// Après avoir changé units.json, lance : node outils/copier-unites.js
var UNITES_SECOURS = {
  "categories": [
    {
      "id": "longueur",
      "nom": {
        "fr": "Longueur",
        "en": "Length"
      },
      "base": "m",
      "unites": [
        {
          "id": "mm",
          "nom": {
            "fr": "Millimètre",
            "en": "Millimetre"
          },
          "symbole": "mm",
          "facteur": 0.001
        },
        {
          "id": "cm",
          "nom": {
            "fr": "Centimètre",
            "en": "Centimetre"
          },
          "symbole": "cm",
          "facteur": 0.01
        },
        {
          "id": "m",
          "nom": {
            "fr": "Mètre",
            "en": "Metre"
          },
          "symbole": "m",
          "facteur": 1
        },
        {
          "id": "km",
          "nom": {
            "fr": "Kilomètre",
            "en": "Kilometre"
          },
          "symbole": "km",
          "facteur": 1000
        },
        {
          "id": "in",
          "nom": {
            "fr": "Pouce",
            "en": "Inch"
          },
          "symbole": "in",
          "facteur": 0.0254
        },
        {
          "id": "ft",
          "nom": {
            "fr": "Pied",
            "en": "Foot"
          },
          "symbole": "ft",
          "facteur": 0.3048
        },
        {
          "id": "yd",
          "nom": {
            "fr": "Yard",
            "en": "Yard"
          },
          "symbole": "yd",
          "facteur": 0.9144
        },
        {
          "id": "mi",
          "nom": {
            "fr": "Mile",
            "en": "Mile"
          },
          "symbole": "mi",
          "facteur": 1609.344
        },
        {
          "id": "nmi",
          "nom": {
            "fr": "Mille marin",
            "en": "Nautical mile"
          },
          "symbole": "nmi",
          "facteur": 1852
        },
        {
          "id": "nm",
          "nom": {
            "fr": "Nanomètre",
            "en": "Nanometre"
          },
          "symbole": "nm",
          "facteur": 1e-09
        },
        {
          "id": "um",
          "nom": {
            "fr": "Micromètre",
            "en": "Micrometre"
          },
          "symbole": "µm",
          "facteur": 1e-06
        },
        {
          "id": "ua",
          "nom": {
            "fr": "Unité astronomique",
            "en": "Astronomical unit"
          },
          "symbole": "ua",
          "facteur": 149597870700
        },
        {
          "id": "al",
          "nom": {
            "fr": "Année-lumière",
            "en": "Light-year"
          },
          "symbole": "al",
          "facteur": 9460730472580800
        }
      ]
    },
    {
      "id": "masse",
      "nom": {
        "fr": "Masse",
        "en": "Mass"
      },
      "base": "kg",
      "unites": [
        {
          "id": "mg",
          "nom": {
            "fr": "Milligramme",
            "en": "Milligram"
          },
          "symbole": "mg",
          "facteur": 1e-06
        },
        {
          "id": "g",
          "nom": {
            "fr": "Gramme",
            "en": "Gram"
          },
          "symbole": "g",
          "facteur": 0.001
        },
        {
          "id": "kg",
          "nom": {
            "fr": "Kilogramme",
            "en": "Kilogram"
          },
          "symbole": "kg",
          "facteur": 1
        },
        {
          "id": "t",
          "nom": {
            "fr": "Tonne",
            "en": "Tonne"
          },
          "symbole": "t",
          "facteur": 1000
        },
        {
          "id": "oz",
          "nom": {
            "fr": "Once",
            "en": "Ounce"
          },
          "symbole": "oz",
          "facteur": 0.028349523125
        },
        {
          "id": "lb",
          "nom": {
            "fr": "Livre",
            "en": "Pound"
          },
          "symbole": "lb",
          "facteur": 0.45359237
        },
        {
          "id": "st",
          "nom": {
            "fr": "Stone",
            "en": "Stone"
          },
          "symbole": "st",
          "facteur": 6.35029318
        }
      ]
    },
    {
      "id": "temperature",
      "nom": {
        "fr": "Température",
        "en": "Temperature"
      },
      "type": "temperature",
      "base": "C",
      "unites": [
        {
          "id": "C",
          "nom": {
            "fr": "Degré Celsius",
            "en": "Degree Celsius"
          },
          "symbole": "°C"
        },
        {
          "id": "F",
          "nom": {
            "fr": "Degré Fahrenheit",
            "en": "Degree Fahrenheit"
          },
          "symbole": "°F"
        },
        {
          "id": "K",
          "nom": {
            "fr": "Kelvin",
            "en": "Kelvin"
          },
          "symbole": "K"
        }
      ]
    },
    {
      "id": "volume",
      "nom": {
        "fr": "Volume",
        "en": "Volume"
      },
      "base": "L",
      "unites": [
        {
          "id": "mL",
          "nom": {
            "fr": "Millilitre",
            "en": "Millilitre"
          },
          "symbole": "mL",
          "facteur": 0.001
        },
        {
          "id": "cL",
          "nom": {
            "fr": "Centilitre",
            "en": "Centilitre"
          },
          "symbole": "cL",
          "facteur": 0.01
        },
        {
          "id": "L",
          "nom": {
            "fr": "Litre",
            "en": "Litre"
          },
          "symbole": "L",
          "facteur": 1
        },
        {
          "id": "m3",
          "nom": {
            "fr": "Mètre cube",
            "en": "Cubic metre"
          },
          "symbole": "m³",
          "facteur": 1000
        },
        {
          "id": "floz",
          "nom": {
            "fr": "Once liquide (US)",
            "en": "Fluid ounce (US)"
          },
          "symbole": "fl oz",
          "facteur": 0.0295735295625
        },
        {
          "id": "cup",
          "nom": {
            "fr": "Tasse (US)",
            "en": "Cup (US)"
          },
          "symbole": "cup",
          "facteur": 0.2365882365
        },
        {
          "id": "pt",
          "nom": {
            "fr": "Pinte (US)",
            "en": "Pint (US)"
          },
          "symbole": "pt",
          "facteur": 0.473176473
        },
        {
          "id": "gal",
          "nom": {
            "fr": "Gallon (US)",
            "en": "Gallon (US)"
          },
          "symbole": "gal",
          "facteur": 3.785411784
        },
        {
          "id": "cac",
          "nom": {
            "fr": "Cuillère à café",
            "en": "Teaspoon"
          },
          "symbole": "c. à c.",
          "facteur": 0.005
        },
        {
          "id": "cas",
          "nom": {
            "fr": "Cuillère à soupe",
            "en": "Tablespoon"
          },
          "symbole": "c. à s.",
          "facteur": 0.015
        }
      ]
    },
    {
      "id": "surface",
      "nom": {
        "fr": "Surface",
        "en": "Area"
      },
      "base": "m2",
      "unites": [
        {
          "id": "cm2",
          "nom": {
            "fr": "Centimètre carré",
            "en": "Square centimetre"
          },
          "symbole": "cm²",
          "facteur": 0.0001
        },
        {
          "id": "m2",
          "nom": {
            "fr": "Mètre carré",
            "en": "Square metre"
          },
          "symbole": "m²",
          "facteur": 1
        },
        {
          "id": "a",
          "nom": {
            "fr": "Are",
            "en": "Are"
          },
          "symbole": "a",
          "facteur": 100
        },
        {
          "id": "ha",
          "nom": {
            "fr": "Hectare",
            "en": "Hectare"
          },
          "symbole": "ha",
          "facteur": 10000
        },
        {
          "id": "km2",
          "nom": {
            "fr": "Kilomètre carré",
            "en": "Square kilometre"
          },
          "symbole": "km²",
          "facteur": 1000000
        },
        {
          "id": "ft2",
          "nom": {
            "fr": "Pied carré",
            "en": "Square foot"
          },
          "symbole": "ft²",
          "facteur": 0.09290304
        },
        {
          "id": "ac",
          "nom": {
            "fr": "Acre",
            "en": "Acre"
          },
          "symbole": "ac",
          "facteur": 4046.8564224
        },
        {
          "id": "mi2",
          "nom": {
            "fr": "Mile carré",
            "en": "Square mile"
          },
          "symbole": "mi²",
          "facteur": 2589988.110336
        }
      ]
    },
    {
      "id": "vitesse",
      "nom": {
        "fr": "Vitesse",
        "en": "Speed"
      },
      "base": "m/s",
      "unites": [
        {
          "id": "ms",
          "nom": {
            "fr": "Mètre par seconde",
            "en": "Metre per second"
          },
          "symbole": "m/s",
          "facteur": 1
        },
        {
          "id": "kmh",
          "nom": {
            "fr": "Kilomètre par heure",
            "en": "Kilometre per hour"
          },
          "symbole": "km/h",
          "facteur": 0.2777777777777778
        },
        {
          "id": "mph",
          "nom": {
            "fr": "Mile par heure",
            "en": "Mile per hour"
          },
          "symbole": "mph",
          "facteur": 0.44704
        },
        {
          "id": "kn",
          "nom": {
            "fr": "Nœud",
            "en": "Knot"
          },
          "symbole": "kn",
          "facteur": 0.5144444444444445
        },
        {
          "id": "fts",
          "nom": {
            "fr": "Pied par seconde",
            "en": "Foot per second"
          },
          "symbole": "ft/s",
          "facteur": 0.3048
        },
        {
          "id": "mach",
          "nom": {
            "fr": "Mach (vitesse du son)",
            "en": "Mach (speed of sound)"
          },
          "symbole": "Mach",
          "facteur": 343
        },
        {
          "id": "c",
          "nom": {
            "fr": "Vitesse de la lumière",
            "en": "Speed of light"
          },
          "symbole": "c",
          "facteur": 299792458
        }
      ]
    },
    {
      "id": "temps",
      "nom": {
        "fr": "Temps",
        "en": "Time"
      },
      "base": "s",
      "unites": [
        {
          "id": "ms",
          "nom": {
            "fr": "Milliseconde",
            "en": "Millisecond"
          },
          "symbole": "ms",
          "facteur": 0.001
        },
        {
          "id": "s",
          "nom": {
            "fr": "Seconde",
            "en": "Second"
          },
          "symbole": "s",
          "facteur": 1
        },
        {
          "id": "min",
          "nom": {
            "fr": "Minute",
            "en": "Minute"
          },
          "symbole": "min",
          "facteur": 60
        },
        {
          "id": "h",
          "nom": {
            "fr": "Heure",
            "en": "Hour"
          },
          "symbole": "h",
          "facteur": 3600
        },
        {
          "id": "j",
          "nom": {
            "fr": "Jour",
            "en": "Day"
          },
          "symbole": "j",
          "facteur": 86400
        },
        {
          "id": "sem",
          "nom": {
            "fr": "Semaine",
            "en": "Week"
          },
          "symbole": "sem",
          "facteur": 604800
        },
        {
          "id": "mois",
          "nom": {
            "fr": "Mois (moyen)",
            "en": "Month (average)"
          },
          "symbole": "mois",
          "facteur": 2629746
        },
        {
          "id": "an",
          "nom": {
            "fr": "Année (moyenne)",
            "en": "Year (average)"
          },
          "symbole": "an",
          "facteur": 31556952
        }
      ]
    },
    {
      "id": "donnees",
      "nom": {
        "fr": "Données numériques",
        "en": "Digital storage"
      },
      "base": "o",
      "unites": [
        {
          "id": "bit",
          "nom": {
            "fr": "Bit",
            "en": "Bit"
          },
          "symbole": "bit",
          "facteur": 0.125
        },
        {
          "id": "o",
          "nom": {
            "fr": "Octet",
            "en": "Byte"
          },
          "symbole": "o",
          "facteur": 1
        },
        {
          "id": "Ko",
          "nom": {
            "fr": "Kilooctet",
            "en": "Kilobyte"
          },
          "symbole": "Ko",
          "facteur": 1000
        },
        {
          "id": "Mo",
          "nom": {
            "fr": "Mégaoctet",
            "en": "Megabyte"
          },
          "symbole": "Mo",
          "facteur": 1000000
        },
        {
          "id": "Go",
          "nom": {
            "fr": "Gigaoctet",
            "en": "Gigabyte"
          },
          "symbole": "Go",
          "facteur": 1000000000
        },
        {
          "id": "To",
          "nom": {
            "fr": "Téraoctet",
            "en": "Terabyte"
          },
          "symbole": "To",
          "facteur": 1000000000000
        },
        {
          "id": "Kio",
          "nom": {
            "fr": "Kibioctet",
            "en": "Kibibyte"
          },
          "symbole": "Kio",
          "facteur": 1024
        },
        {
          "id": "Mio",
          "nom": {
            "fr": "Mébioctet",
            "en": "Mebibyte"
          },
          "symbole": "Mio",
          "facteur": 1048576
        },
        {
          "id": "Gio",
          "nom": {
            "fr": "Gibioctet",
            "en": "Gibibyte"
          },
          "symbole": "Gio",
          "facteur": 1073741824
        },
        {
          "id": "Po",
          "nom": {
            "fr": "Pétaoctet",
            "en": "Petabyte"
          },
          "symbole": "Po",
          "facteur": 1000000000000000
        },
        {
          "id": "Tio",
          "nom": {
            "fr": "Tébioctet",
            "en": "Tebibyte"
          },
          "symbole": "Tio",
          "facteur": 1099511627776
        }
      ]
    },
    {
      "id": "energie",
      "nom": {
        "fr": "Énergie",
        "en": "Energy"
      },
      "base": "J",
      "unites": [
        {
          "id": "J",
          "nom": {
            "fr": "Joule",
            "en": "Joule"
          },
          "symbole": "J",
          "facteur": 1
        },
        {
          "id": "kJ",
          "nom": {
            "fr": "Kilojoule",
            "en": "Kilojoule"
          },
          "symbole": "kJ",
          "facteur": 1000
        },
        {
          "id": "cal",
          "nom": {
            "fr": "Calorie",
            "en": "Calorie"
          },
          "symbole": "cal",
          "facteur": 4.184
        },
        {
          "id": "kcal",
          "nom": {
            "fr": "Kilocalorie",
            "en": "Kilocalorie"
          },
          "symbole": "kcal",
          "facteur": 4184
        },
        {
          "id": "Wh",
          "nom": {
            "fr": "Wattheure",
            "en": "Watt-hour"
          },
          "symbole": "Wh",
          "facteur": 3600
        },
        {
          "id": "kWh",
          "nom": {
            "fr": "Kilowattheure",
            "en": "Kilowatt-hour"
          },
          "symbole": "kWh",
          "facteur": 3600000
        },
        {
          "id": "eV",
          "nom": {
            "fr": "Électronvolt",
            "en": "Electronvolt"
          },
          "symbole": "eV",
          "facteur": 1.602176634e-19
        },
        {
          "id": "BTU",
          "nom": {
            "fr": "BTU",
            "en": "BTU"
          },
          "symbole": "BTU",
          "facteur": 1055.05585262
        }
      ]
    },
    {
      "id": "puissance",
      "nom": {
        "fr": "Puissance",
        "en": "Power"
      },
      "base": "W",
      "unites": [
        {
          "id": "W",
          "nom": {
            "fr": "Watt",
            "en": "Watt"
          },
          "symbole": "W",
          "facteur": 1
        },
        {
          "id": "kW",
          "nom": {
            "fr": "Kilowatt",
            "en": "Kilowatt"
          },
          "symbole": "kW",
          "facteur": 1000
        },
        {
          "id": "MW",
          "nom": {
            "fr": "Mégawatt",
            "en": "Megawatt"
          },
          "symbole": "MW",
          "facteur": 1000000
        },
        {
          "id": "ch",
          "nom": {
            "fr": "Cheval-vapeur",
            "en": "Metric horsepower"
          },
          "symbole": "ch",
          "facteur": 735.49875
        },
        {
          "id": "hp",
          "nom": {
            "fr": "Cheval anglais",
            "en": "Horsepower"
          },
          "symbole": "hp",
          "facteur": 745.6998715822702
        }
      ]
    },
    {
      "id": "pression",
      "nom": {
        "fr": "Pression",
        "en": "Pressure"
      },
      "base": "Pa",
      "unites": [
        {
          "id": "Pa",
          "nom": {
            "fr": "Pascal",
            "en": "Pascal"
          },
          "symbole": "Pa",
          "facteur": 1
        },
        {
          "id": "hPa",
          "nom": {
            "fr": "Hectopascal",
            "en": "Hectopascal"
          },
          "symbole": "hPa",
          "facteur": 100
        },
        {
          "id": "bar",
          "nom": {
            "fr": "Bar",
            "en": "Bar"
          },
          "symbole": "bar",
          "facteur": 100000
        },
        {
          "id": "atm",
          "nom": {
            "fr": "Atmosphère",
            "en": "Atmosphere"
          },
          "symbole": "atm",
          "facteur": 101325
        },
        {
          "id": "psi",
          "nom": {
            "fr": "PSI",
            "en": "PSI"
          },
          "symbole": "psi",
          "facteur": 6894.757293168
        },
        {
          "id": "mmHg",
          "nom": {
            "fr": "Millimètre de mercure",
            "en": "Millimetre of mercury"
          },
          "symbole": "mmHg",
          "facteur": 133.322387415
        }
      ]
    },
    {
      "id": "force",
      "nom": {
        "fr": "Force",
        "en": "Force"
      },
      "base": "N",
      "unites": [
        {
          "id": "N",
          "nom": {
            "fr": "Newton",
            "en": "Newton"
          },
          "symbole": "N",
          "facteur": 1
        },
        {
          "id": "kN",
          "nom": {
            "fr": "Kilonewton",
            "en": "Kilonewton"
          },
          "symbole": "kN",
          "facteur": 1000
        },
        {
          "id": "kgf",
          "nom": {
            "fr": "Kilogramme-force",
            "en": "Kilogram-force"
          },
          "symbole": "kgf",
          "facteur": 9.80665
        },
        {
          "id": "lbf",
          "nom": {
            "fr": "Livre-force",
            "en": "Pound-force"
          },
          "symbole": "lbf",
          "facteur": 4.4482216152605
        }
      ]
    },
    {
      "id": "angle",
      "nom": {
        "fr": "Angle",
        "en": "Angle"
      },
      "base": "deg",
      "unites": [
        {
          "id": "deg",
          "nom": {
            "fr": "Degré",
            "en": "Degree"
          },
          "symbole": "°",
          "facteur": 1
        },
        {
          "id": "rad",
          "nom": {
            "fr": "Radian",
            "en": "Radian"
          },
          "symbole": "rad",
          "facteur": 57.29577951308232
        },
        {
          "id": "grad",
          "nom": {
            "fr": "Grade",
            "en": "Gradian"
          },
          "symbole": "gon",
          "facteur": 0.9
        },
        {
          "id": "tour",
          "nom": {
            "fr": "Tour",
            "en": "Turn"
          },
          "symbole": "tr",
          "facteur": 360
        },
        {
          "id": "minarc",
          "nom": {
            "fr": "Minute d’arc",
            "en": "Arcminute"
          },
          "symbole": "′",
          "facteur": 0.016666666666666666
        },
        {
          "id": "secarc",
          "nom": {
            "fr": "Seconde d’arc",
            "en": "Arcsecond"
          },
          "symbole": "″",
          "facteur": 0.0002777777777777778
        }
      ]
    },
    {
      "id": "frequence",
      "nom": {
        "fr": "Fréquence",
        "en": "Frequency"
      },
      "base": "Hz",
      "unites": [
        {
          "id": "Hz",
          "nom": {
            "fr": "Hertz",
            "en": "Hertz"
          },
          "symbole": "Hz",
          "facteur": 1
        },
        {
          "id": "kHz",
          "nom": {
            "fr": "Kilohertz",
            "en": "Kilohertz"
          },
          "symbole": "kHz",
          "facteur": 1000
        },
        {
          "id": "MHz",
          "nom": {
            "fr": "Mégahertz",
            "en": "Megahertz"
          },
          "symbole": "MHz",
          "facteur": 1000000
        },
        {
          "id": "GHz",
          "nom": {
            "fr": "Gigahertz",
            "en": "Gigahertz"
          },
          "symbole": "GHz",
          "facteur": 1000000000
        },
        {
          "id": "rpm",
          "nom": {
            "fr": "Tour par minute",
            "en": "Revolution per minute"
          },
          "symbole": "tr/min",
          "facteur": 0.016666666666666666
        }
      ]
    },
    {
      "id": "consommation",
      "nom": {
        "fr": "Consommation (carburant)",
        "en": "Fuel consumption"
      },
      "type": "inverse",
      "base": "L100",
      "unites": [
        {
          "id": "L100",
          "nom": {
            "fr": "Litre aux 100 km",
            "en": "Litre per 100 km"
          },
          "symbole": "L/100 km",
          "facteur": 1
        },
        {
          "id": "kmL",
          "nom": {
            "fr": "Kilomètre par litre",
            "en": "Kilometre per litre"
          },
          "symbole": "km/L",
          "facteur": 100
        },
        {
          "id": "mpg",
          "nom": {
            "fr": "Mile par gallon (US)",
            "en": "Mile per gallon (US)"
          },
          "symbole": "mpg",
          "facteur": 235.214583
        },
        {
          "id": "mpguk",
          "nom": {
            "fr": "Mile par gallon (UK)",
            "en": "Mile per gallon (UK)"
          },
          "symbole": "mpg UK",
          "facteur": 282.480936
        }
      ]
    }
  ]
};
