window.BENCHMARK_DATA = {
  "lastUpdate": 1798545617494,
  "repoUrl": "https://github.com/Jotrorox/dodo",
  "entries": {
    "Standard library (Ubuntu 24.04 x86-64, -O3)": [
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "90b33d2d47b20522755f347d8e312cf4561208cd",
          "message": "Merge pull request #57 from Jotrorox/pl011-uart-driver\n\nAdd reusable PL011 UART support for RP2040 and RP2350",
          "timestamp": "2026-10-19T07:24:53Z",
          "url": "https://github.com/Jotrorox/dodo/commit/90b33d2d47b20522755f347d8e312cf4561208cd"
        },
        "date": 1792402995003,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 200.020984,
            "range": "197.391 to 202.823",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 592.9735874407751,
            "range": "586.233 to 609.065",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 489.1380635403136,
            "range": "482.536 to 527.465",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 2803.875834613773,
            "range": "2785.860 to 2845.910",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 2599.7835750931013,
            "range": "2573.033 to 2621.191",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 40250.286993690206,
            "range": "40068.192 to 40702.155",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 161022.87520391517,
            "range": "159215.510 to 171479.067",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 7406.097736431773,
            "range": "7320.241 to 7973.274",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 2481.594908330012,
            "range": "2451.262 to 2520.677",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 458926.14319248823,
            "range": "454416.955 to 469492.927",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 18990.5789,
            "range": "18941.047 to 19138.896",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 7356999.074074074,
            "range": "7189014.370 to 7539120.222",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 83399.75766484671,
            "range": "81603.677 to 87424.910",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 196.798674,
            "range": "194.703 to 200.474",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 190.79591,
            "range": "187.843 to 199.631",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.357894012986264,
            "range": "1.350 to 1.369",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 117.61109213843413,
            "range": "117.235 to 120.548",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 413.1195183837116,
            "range": "410.587 to 439.063",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 119.36877629419395,
            "range": "118.789 to 121.592",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.3563621044954828,
            "range": "1.341 to 1.381",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 81.82073196085557,
            "range": "80.460 to 82.160",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 889.3119717930774,
            "range": "880.906 to 959.820",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 1974.4640144393472,
            "range": "1956.593 to 2000.110",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 1245.1774089750254,
            "range": "1229.448 to 1327.263",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 3021.097260564876,
            "range": "2991.621 to 3079.491",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 191.818298,
            "range": "190.455 to 193.205",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 394.4411694577824,
            "range": "391.217 to 399.337",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 668.8825496987238,
            "range": "661.903 to 710.133",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 1416.2676579398715,
            "range": "1401.057 to 1423.454",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 2681.1744068277267,
            "range": "2654.649 to 2832.777",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 6541.852855759923,
            "range": "6462.284 to 6624.862",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 934.4762063292178,
            "range": "924.896 to 947.568",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 1569.2459213586974,
            "range": "1561.512 to 1576.024",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 2670.37222810995,
            "range": "2631.121 to 3027.824",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 3655.8284568372806,
            "range": "3627.605 to 3709.313",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 6395.772223818188,
            "range": "6363.450 to 6443.480",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 32205.884448025787,
            "range": "31818.530 to 32430.704",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 34.633691439359616,
            "range": "34.326 to 34.707",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 31.48149845938267,
            "range": "31.344 to 31.859",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 99.57290723731231,
            "range": "98.502 to 104.604",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 21.986316539960786,
            "range": "21.842 to 22.208",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 543.1459559025677,
            "range": "536.855 to 604.065",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 52.7740845040488,
            "range": "52.573 to 54.138",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 43.2804612146156,
            "range": "43.112 to 43.480",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 554.5052725742536,
            "range": "552.225 to 560.993",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 75.31654837362463,
            "range": "74.362 to 76.886",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 48.316583900711905,
            "range": "48.000 to 50.882",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 2183.5980427614086,
            "range": "2149.429 to 2220.213",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 84.78164050703079,
            "range": "84.011 to 85.598",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 90.07465904510384,
            "range": "87.874 to 90.632",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 15505.112985086282,
            "range": "15394.146 to 15719.341",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2430.0316256574006,
            "range": "2405.447 to 2723.325",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 140.96448698377495,
            "range": "138.409 to 146.839",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 35.92077970953183,
            "range": "35.730 to 37.306",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 2.9727707443551386,
            "range": "2.952 to 3.236",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 60.05437024244533,
            "range": "59.536 to 65.125",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 28.120467875000383,
            "range": "27.967 to 30.693",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 106.13283224816072,
            "range": "104.396 to 117.536",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 101.29763699524685,
            "range": "99.704 to 103.329",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 109.04846501926086,
            "range": "108.242 to 112.534",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 115.8173898438713,
            "range": "113.293 to 119.004",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 104.69094628727994,
            "range": "102.753 to 108.134",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 102.83636904689973,
            "range": "99.944 to 105.176",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 103.52516805034746,
            "range": "101.996 to 110.711",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 100.50425601355762,
            "range": "98.647 to 102.672",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 237.7637193873372,
            "range": "235.398 to 241.882",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 430.6539056644574,
            "range": "427.082 to 440.888",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 203.1904436151048,
            "range": "201.417 to 208.477",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 408.04921787447205,
            "range": "404.511 to 412.745",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 236.74109847359043,
            "range": "232.168 to 238.777",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 427.993326340809,
            "range": "425.468 to 433.521",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 236.33878608182007,
            "range": "232.192 to 237.465",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 429.7808682007706,
            "range": "422.757 to 456.232",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 323.4517140809734,
            "range": "320.759 to 334.900",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 660.4299955563107,
            "range": "651.996 to 664.471",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 290.88126702158644,
            "range": "284.489 to 313.806",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 627.7210981085227,
            "range": "619.090 to 672.760",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 327.73788321442044,
            "range": "322.195 to 354.385",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 668.8158716495863,
            "range": "656.625 to 679.504",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 325.4489451015861,
            "range": "321.427 to 351.585",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 662.9267702584095,
            "range": "647.491 to 695.812",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 253.3553078434076,
            "range": "247.220 to 259.175",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 528.8322925696428,
            "range": "524.837 to 538.402",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 203.24551157713952,
            "range": "199.460 to 228.725",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 401.5020486859499,
            "range": "396.833 to 433.951",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 250.61708941306614,
            "range": "248.717 to 258.859",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 532.6310469254822,
            "range": "528.200 to 579.340",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 255.61538374577478,
            "range": "247.152 to 274.221",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 531.9114450465886,
            "range": "527.162 to 543.363",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 353.3723612923925,
            "range": "339.667 to 358.212",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 603.3305895713847,
            "range": "595.724 to 612.144",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 202.91399549528728,
            "range": "199.494 to 215.549",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 413.46851388041165,
            "range": "410.244 to 414.801",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 341.80337542782956,
            "range": "324.965 to 354.728",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 604.2411709376635,
            "range": "590.078 to 615.563",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 345.490492286497,
            "range": "330.495 to 373.084",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 589.134141442423,
            "range": "587.745 to 611.088",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 558.4139215249197,
            "range": "553.757 to 607.306",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 200.35028207216715,
            "range": "199.161 to 204.039",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 561.7820272027988,
            "range": "558.375 to 571.344",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 246.02416373136407,
            "range": "244.199 to 248.400",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 554.5795454545455,
            "range": "549.688 to 566.224",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 202.063267,
            "range": "199.191 to 217.652",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 562.0350711866836,
            "range": "553.151 to 571.324",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 203.12483823735843,
            "range": "198.644 to 218.804",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1473.981921435289,
            "range": "1444.564 to 1615.639",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2375.2986689842373,
            "range": "2341.132 to 2439.174",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1253.0156769425776,
            "range": "1235.877 to 1265.964",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 2173.1330639093703,
            "range": "2129.030 to 2239.950",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1466.784307516451,
            "range": "1436.084 to 1487.143",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2358.4811180108118,
            "range": "2324.745 to 2368.118",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1460.5339804404912,
            "range": "1443.707 to 1512.311",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2342.7399781679674,
            "range": "2322.424 to 2363.841",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 2114.1562242287114,
            "range": "2089.407 to 2168.079",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 3115.4769949506867,
            "range": "3078.011 to 3168.402",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1803.7938467533388,
            "range": "1769.407 to 1926.468",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 2901.214557697114,
            "range": "2878.961 to 2972.664",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 2161.6006059622355,
            "range": "2122.732 to 2345.535",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 3158.853647312715,
            "range": "3133.891 to 3209.384",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 2154.3578851990133,
            "range": "2103.496 to 2194.021",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 3186.540302866758,
            "range": "3106.274 to 3254.784",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1505.3157104327572,
            "range": "1497.508 to 1514.602",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2675.424418034967,
            "range": "2627.678 to 2699.732",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1268.817506214837,
            "range": "1244.863 to 1447.898",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 2095.4863216008075,
            "range": "2082.847 to 2136.897",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1536.2161390127542,
            "range": "1497.393 to 1561.871",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2723.6206715139415,
            "range": "2672.383 to 2796.910",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1513.8819092398878,
            "range": "1505.299 to 1553.526",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2705.025123604244,
            "range": "2685.596 to 2796.482",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1618.1512198239363,
            "range": "1590.992 to 1776.832",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2518.5414043764986,
            "range": "2468.117 to 2541.797",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1266.0860932438454,
            "range": "1234.894 to 1288.105",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2176.915114480535,
            "range": "2149.511 to 2207.625",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1593.5763957415743,
            "range": "1574.441 to 1633.904",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2476.804509002875,
            "range": "2456.089 to 2555.305",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1600.9637931855332,
            "range": "1568.050 to 1617.463",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2498.666334824523,
            "range": "2425.223 to 2564.373",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 2012.8746595400462,
            "range": "1965.653 to 2055.820",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 239.91493387437413,
            "range": "237.183 to 246.035",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 2016.3600428835196,
            "range": "1991.111 to 2123.794",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 313.0269159968258,
            "range": "309.357 to 342.299",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 2026.390690264402,
            "range": "1995.377 to 2074.456",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 244.8985077555024,
            "range": "240.850 to 252.319",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 1944.0293207893983,
            "range": "1907.391 to 1990.713",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 234.27748633706733,
            "range": "230.080 to 245.488",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5456.525968831886,
            "range": "5348.854 to 5532.676",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 10428.713691868017,
            "range": "10359.612 to 11362.639",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4617.4507608448785,
            "range": "4516.785 to 4641.898",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9830.937576439508,
            "range": "9625.292 to 9984.342",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5290.168909300889,
            "range": "5146.685 to 5455.800",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 10007.714456205895,
            "range": "9873.252 to 10400.545",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5426.335442037008,
            "range": "5211.593 to 5985.951",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 10278.261525739095,
            "range": "9885.435 to 10579.685",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 7927.883642562639,
            "range": "7768.562 to 8103.666",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 13505.93966571545,
            "range": "13439.165 to 14737.698",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 6957.045703839122,
            "range": "6769.930 to 6987.420",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 12885.328189566115,
            "range": "12701.317 to 14019.203",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 7984.77220336307,
            "range": "7842.548 to 8024.993",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 13700.610172926235,
            "range": "13453.073 to 14380.560",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 8030.9322143579375,
            "range": "7827.865 to 8582.251",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 13692.049242424242,
            "range": "13479.878 to 13957.675",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5624.256156256995,
            "range": "5527.288 to 5735.082",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 11365.15833286143,
            "range": "11133.706 to 11418.479",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4856.964237516869,
            "range": "4553.908 to 5272.051",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9908.623424395508,
            "range": "9780.983 to 10018.122",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5606.470633495768,
            "range": "5553.108 to 5669.090",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 11548.006011796733,
            "range": "11298.528 to 12331.248",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5670.632214803079,
            "range": "5580.408 to 5911.343",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 11546.378524396421,
            "range": "11375.397 to 12438.850",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5850.170529990843,
            "range": "5736.258 to 5905.118",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 11006.875489769263,
            "range": "10919.643 to 11142.844",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4877.6568666043395,
            "range": "4686.549 to 4979.387",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9865.948735711812,
            "range": "9767.890 to 10121.197",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5832.762059003764,
            "range": "5803.209 to 6092.772",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 11028.306639662816,
            "range": "10895.697 to 11152.306",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5849.789272142649,
            "range": "5783.379 to 5936.291",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 11003.62157827794,
            "range": "10863.051 to 12005.084",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 15312.724056788767,
            "range": "15151.672 to 15333.899",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 246.36315312023586,
            "range": "241.095 to 250.712",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 15279.892227657427,
            "range": "15144.001 to 16711.959",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 319.5413634011799,
            "range": "315.625 to 337.314",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 15331.748678709473,
            "range": "15251.023 to 16952.492",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 250.01514161288895,
            "range": "243.636 to 252.311",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 15441.510216623137,
            "range": "15335.024 to 15848.068",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 244.56667633583245,
            "range": "242.132 to 248.296",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 42851.548835125446,
            "range": "42077.283 to 46367.016",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 59344.709032068255,
            "range": "59002.694 to 60246.472",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 37307.66725321133,
            "range": "36929.045 to 37747.645",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 54338.84196259149,
            "range": "53292.204 to 54632.255",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 43311.49544201823,
            "range": "42319.297 to 44480.077",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 59521.73280342403,
            "range": "58159.102 to 61442.748",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 42729.980627500525,
            "range": "42268.164 to 43504.762",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 59738.517118189935,
            "range": "58306.258 to 60160.069",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 62054.77738515901,
            "range": "60047.865 to 64121.841",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 82663.2678798138,
            "range": "79508.798 to 89680.681",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 55373.824523160765,
            "range": "54633.932 to 59731.102",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 77412.18552875696,
            "range": "75690.078 to 83004.374",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 61861.96875,
            "range": "60603.447 to 62820.826",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 83534.01071122536,
            "range": "82517.729 to 91451.882",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 61328.86358136721,
            "range": "59558.338 to 63702.697",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 81678.42335153297,
            "range": "80359.129 to 94355.134",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 44610.003619909505,
            "range": "42976.358 to 45067.780",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 66770.41910582181,
            "range": "65752.874 to 67735.583",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 38566.742704480064,
            "range": "37795.112 to 42864.416",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 54450.582346609255,
            "range": "54174.657 to 56080.966",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 44136.463356461405,
            "range": "43739.193 to 45304.909",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 66022.51717032967,
            "range": "64708.605 to 66820.033",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 44674.13975955346,
            "range": "44262.448 to 45383.474",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 66161.4588429752,
            "range": "65294.056 to 70196.067",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 44469.50336215178,
            "range": "44209.606 to 45089.337",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 62834.08801441875,
            "range": "61770.894 to 67954.283",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 38656.73851656626,
            "range": "37792.823 to 38955.575",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 54164.148577449945,
            "range": "52557.100 to 55938.277",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 44889.66206896552,
            "range": "43849.606 to 45470.332",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 62197.953129724825,
            "range": "60953.520 to 63597.852",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 44907.47864967583,
            "range": "44191.483 to 49942.688",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 62357.76856967465,
            "range": "61650.513 to 71757.345",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 87538.115,
            "range": "86669 to 89067",
            "unit": "ns/request",
            "extra": "p95 latency 104.7 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 55659.095,
            "range": "50852 to 58899",
            "unit": "ns/request",
            "extra": "p95 latency 64.2 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 67532.843125,
            "range": "65785 to 69257",
            "unit": "ns/request",
            "extra": "p95 latency 1247.9 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c790ad0ae61f5bfa7974fa69dcd1b92a42a6224c",
          "message": "Merge pull request #61 from Jotrorox/uart-and-bus-targets\n\nAdd serial ports, bus targets, and SPI and UART options to the RP chips",
          "timestamp": "2026-10-26T11:23:24Z",
          "url": "https://github.com/Jotrorox/dodo/commit/c790ad0ae61f5bfa7974fa69dcd1b92a42a6224c"
        },
        "date": 1793094325541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 200.419308,
            "range": "197.799 to 202.078",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 579.5530616838604,
            "range": "564.119 to 585.960",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 654.4112761960371,
            "range": "648.063 to 658.660",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 2799.130490239574,
            "range": "2784.676 to 2827.475",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 2533.740688791484,
            "range": "2507.721 to 2545.512",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 39319.18317530765,
            "range": "38208.670 to 39784.362",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 156776.58700696056,
            "range": "152482.718 to 157211.373",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 7313.728070492218,
            "range": "7168.617 to 7485.380",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 2311.614683434414,
            "range": "2308.121 to 2317.480",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 440310.5065502183,
            "range": "433506.456 to 447899.871",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 17913.9021,
            "range": "17843.218 to 18154.040",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 6900219.392857143,
            "range": "6855217.893 to 7030666.750",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 77415.54599056604,
            "range": "76518.190 to 79540.874",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 184.184033,
            "range": "183.912 to 191.130",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 179.103022,
            "range": "175.287 to 182.011",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.297800804548238,
            "range": "1.289 to 1.336",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 115.49441032989957,
            "range": "113.628 to 116.351",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 400.61465140614246,
            "range": "382.971 to 403.279",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 111.23178338012228,
            "range": "110.662 to 116.970",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.291963317439206,
            "range": "1.273 to 1.335",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 78.11768951578004,
            "range": "76.936 to 79.110",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 855.6673084792487,
            "range": "839.538 to 877.690",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 1901.9420615208253,
            "range": "1893.812 to 1909.599",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 1192.707497467072,
            "range": "1177.181 to 1202.211",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 2866.010116396034,
            "range": "2803.354 to 2910.761",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 186.95263,
            "range": "180.396 to 188.283",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 382.8183500236594,
            "range": "379.701 to 394.757",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 649.8721950438688,
            "range": "640.288 to 673.130",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 1406.9032664294255,
            "range": "1349.889 to 1419.671",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 2456.55057003966,
            "range": "2451.950 to 2534.713",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 6172.357823994188,
            "range": "6063.785 to 6400.245",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 895.8916218258835,
            "range": "880.895 to 905.252",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 1515.2753422468438,
            "range": "1504.453 to 1587.554",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 2520.7229286171537,
            "range": "2482.554 to 2608.772",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 3601.5629024403443,
            "range": "3568.203 to 3646.221",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 6203.342495250158,
            "range": "6085.681 to 6311.810",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 31039.756933375837,
            "range": "30185.903 to 31278.128",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 33.51643075935927,
            "range": "32.829 to 34.234",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 30.251467481262395,
            "range": "30.137 to 30.417",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 98.82562946279333,
            "range": "95.640 to 101.397",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 21.286393482457946,
            "range": "21.077 to 21.587",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 535.4524779462915,
            "range": "527.453 to 542.430",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 51.64608750575324,
            "range": "51.197 to 51.924",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 44.72659405770859,
            "range": "44.093 to 46.281",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 549.3179230017287,
            "range": "541.913 to 557.512",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 70.75887953137376,
            "range": "70.187 to 74.662",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 46.0115287002856,
            "range": "45.247 to 46.757",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 1947.339919933817,
            "range": "1908.837 to 2011.362",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 82.17911342043865,
            "range": "79.658 to 83.027",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 88.59416789568213,
            "range": "83.400 to 89.927",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 14632.706862143077,
            "range": "14420.986 to 15124.479",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2320.3487357921595,
            "range": "2241.496 to 2379.151",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 135.8093319320342,
            "range": "132.124 to 140.024",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 34.21269157948479,
            "range": "33.551 to 34.479",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 2.8702538700626383,
            "range": "2.769 to 2.896",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 58.42378336811086,
            "range": "57.447 to 59.614",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 26.839201929999515,
            "range": "26.442 to 27.211",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 101.87585143304395,
            "range": "97.415 to 103.318",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 96.11425399415778,
            "range": "95.533 to 100.108",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 108.20516178857687,
            "range": "103.350 to 110.583",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 111.28212114033009,
            "range": "105.738 to 116.126",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 99.33020480607858,
            "range": "96.798 to 100.980",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 97.66884804861799,
            "range": "94.899 to 99.513",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 98.87465375050152,
            "range": "97.016 to 102.118",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 96.2839067739772,
            "range": "93.980 to 99.588",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 222.86250943410653,
            "range": "218.454 to 226.083",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 399.37268672546384,
            "range": "397.712 to 418.415",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 191.743799,
            "range": "186.140 to 196.133",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 376.66761616659454,
            "range": "373.230 to 382.649",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 224.076128291996,
            "range": "221.306 to 235.670",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 401.65650049743044,
            "range": "396.123 to 416.630",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 233.8571109414644,
            "range": "225.874 to 428.794",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 426.27690086755536,
            "range": "403.537 to 1069.595",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 322.9552089559288,
            "range": "314.037 to 326.845",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 659.8009573524936,
            "range": "632.928 to 701.982",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 291.8625140612786,
            "range": "282.651 to 293.687",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 622.4948538699566,
            "range": "613.099 to 752.867",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 326.2754304121219,
            "range": "318.824 to 333.381",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 659.3584191544053,
            "range": "643.928 to 748.324",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 326.61307208237986,
            "range": "321.350 to 331.595",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 654.2185850296988,
            "range": "647.764 to 674.417",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 247.78118527291164,
            "range": "244.305 to 256.192",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 526.9895591461559,
            "range": "522.352 to 545.159",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 202.0060871448163,
            "range": "195.496 to 207.917",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 397.08599640199526,
            "range": "393.715 to 401.749",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 243.10707050055976,
            "range": "237.630 to 247.107",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 519.2767865915023,
            "range": "513.793 to 614.530",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 241.75599747954467,
            "range": "236.963 to 249.915",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 515.9662809665931,
            "range": "502.418 to 551.472",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 330.737593688894,
            "range": "325.536 to 349.926",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 578.2599170519715,
            "range": "567.274 to 588.733",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 201.019189,
            "range": "194.965 to 203.743",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 405.5898182341868,
            "range": "399.033 to 411.315",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 341.79057905738705,
            "range": "322.448 to 347.024",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 590.1544292547769,
            "range": "579.138 to 595.996",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 335.2139493993037,
            "range": "325.974 to 413.361",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 580.6874383348793,
            "range": "571.896 to 594.889",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 542.1028650035279,
            "range": "530.679 to 598.882",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 196.071092,
            "range": "193.673 to 208.888",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 544.1092768917844,
            "range": "540.897 to 561.173",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 239.61093103956125,
            "range": "234.178 to 245.110",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 539.9603202416058,
            "range": "535.280 to 546.156",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 196.573982,
            "range": "192.194 to 202.286",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 543.4649932806784,
            "range": "539.654 to 594.111",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 193.548887,
            "range": "189.815 to 197.313",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1408.7413610437861,
            "range": "1374.730 to 1428.979",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2286.212461845173,
            "range": "2248.723 to 2347.964",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1200.1070945986344,
            "range": "1180.237 to 1467.269",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 2075.277810313801,
            "range": "2053.479 to 2088.438",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1408.8871701415255,
            "range": "1384.256 to 1442.250",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2266.3418885596,
            "range": "2211.475 to 2421.268",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1415.15820349097,
            "range": "1350.461 to 1447.164",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2267.498549616604,
            "range": "2202.940 to 2426.076",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 2074.114103024036,
            "range": "2009.351 to 2092.214",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 3039.3966556306545,
            "range": "2926.996 to 3065.413",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1801.7705747733473,
            "range": "1780.102 to 2034.388",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 2918.3213692827294,
            "range": "2863.751 to 3437.792",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 2091.238025055269,
            "range": "2084.193 to 2134.273",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 3087.554372968242,
            "range": "3057.291 to 3157.238",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 2118.4447654043033,
            "range": "2090.946 to 2190.643",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 3079.665802991045,
            "range": "3051.219 to 3112.563",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1505.6014325741141,
            "range": "1495.174 to 1520.145",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2681.171024715882,
            "range": "2653.499 to 2988.235",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1274.7808396605628,
            "range": "1258.435 to 1301.163",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 2139.0643164026746,
            "range": "2114.577 to 2386.023",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1509.7829456193354,
            "range": "1445.478 to 1549.598",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2687.043497448628,
            "range": "2643.049 to 2734.310",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1491.6909706409206,
            "range": "1456.393 to 1507.483",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2653.1895380345854,
            "range": "2627.803 to 2689.032",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1603.7918338187612,
            "range": "1574.855 to 1795.637",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2490.518970973979,
            "range": "2479.036 to 2548.084",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1262.795307846671,
            "range": "1205.171 to 1279.774",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2155.9355110998563,
            "range": "2134.440 to 2564.677",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1641.0979882272286,
            "range": "1567.193 to 1662.813",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2497.5625398694733,
            "range": "2473.288 to 2865.609",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1620.6951771701124,
            "range": "1567.143 to 1789.185",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2495.5047788198617,
            "range": "2461.635 to 2570.371",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 2031.8646483446455,
            "range": "2011.758 to 2081.891",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 243.18803940349878,
            "range": "242.820 to 250.684",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 2040.7229400118383,
            "range": "1997.637 to 2215.440",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 320.61189998744584,
            "range": "314.029 to 340.971",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 1997.3307451994017,
            "range": "1976.556 to 2020.761",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 238.01643656806533,
            "range": "236.003 to 248.213",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 1977.7977827630957,
            "range": "1944.072 to 2008.676",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 238.86122079669627,
            "range": "231.659 to 243.553",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5411.8990870557545,
            "range": "5331.381 to 5699.882",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 10380.13208243293,
            "range": "10294.878 to 11669.684",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4545.70444196636,
            "range": "4532.818 to 4734.606",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9804.701356146405,
            "range": "9659.725 to 10447.029",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5401.8264443025855,
            "range": "5230.089 to 5425.376",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 10242.306000965304,
            "range": "10030.477 to 10431.191",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5410.761993517018,
            "range": "5274.033 to 5471.352",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 10247.64116800329,
            "range": "10006.550 to 10367.448",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 7930.370186092066,
            "range": "7747.926 to 8866.749",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 13939.097448909615,
            "range": "13556.890 to 15245.246",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 6813.804822125891,
            "range": "6718.454 to 6986.420",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 12725.713151207116,
            "range": "12545.762 to 12942.966",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 7897.167404271695,
            "range": "7749.461 to 8189.446",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 13543.501853974247,
            "range": "13440.785 to 13607.268",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 7844.287699032157,
            "range": "7697.285 to 7914.664",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 13511.668126154478,
            "range": "13345.564 to 13599.053",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5637.54416413018,
            "range": "5579.568 to 5714.106",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 11382.932973459288,
            "range": "11346.735 to 11544.861",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4844.856554826975,
            "range": "4737.801 to 4961.148",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9812.709748411944,
            "range": "9676.625 to 10021.031",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5577.016354944226,
            "range": "5547.440 to 5661.090",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 11309.50764682472,
            "range": "11043.851 to 12768.559",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5578.2034830692055,
            "range": "5490.046 to 5665.894",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 11249.91874578557,
            "range": "11020.264 to 12416.857",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5813.4476442045425,
            "range": "5779.787 to 5884.900",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 10960.887281200889,
            "range": "10842.038 to 11146.240",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4821.99572032844,
            "range": "4583.503 to 4860.190",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9863.73157558796,
            "range": "9826.455 to 9936.794",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5606.244184690725,
            "range": "5466.063 to 5791.469",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 10614.004974326059,
            "range": "10425.980 to 11168.995",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5731.971788120234,
            "range": "5668.241 to 5882.217",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 10747.931854113285,
            "range": "10645.012 to 11343.243",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 14919.2125611132,
            "range": "14288.506 to 16129.105",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 238.53506496103338,
            "range": "233.453 to 242.855",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 14778.953752955083,
            "range": "14695.638 to 17736.668",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 309.9112992404615,
            "range": "297.521 to 313.048",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 14902.698514887703,
            "range": "14527.548 to 16988.814",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 235.70082788850812,
            "range": "229.613 to 243.519",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 14814.409531443562,
            "range": "14541.815 to 15031.430",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 242.06391836919667,
            "range": "232.165 to 249.852",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 42744.36764124852,
            "range": "41869.347 to 43447.439",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 59028.514814814815,
            "range": "58638.023 to 61188.540",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 37580.804323928176,
            "range": "36746.128 to 41197.983",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 54153.90665176076,
            "range": "53813.843 to 61311.087",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 42512.133247918,
            "range": "41890.422 to 48492.037",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 59238.806612053835,
            "range": "58549.065 to 60089.535",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 42327.144883264235,
            "range": "41557.607 to 44035.370",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 58661.27812407242,
            "range": "57785.213 to 59785.521",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 62746.59292866082,
            "range": "62038.920 to 70844.519",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 83434.45243128964,
            "range": "82572.493 to 84942.630",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 55569.06053412463,
            "range": "54668.675 to 56393.427",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 77105.7864188164,
            "range": "75561.491 to 79199.208",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 62639.12749244713,
            "range": "62454.187 to 64184.114",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 82950.2227826818,
            "range": "81874.784 to 85220.087",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 61845.142857142855,
            "range": "60737.612 to 74405.867",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 81529.69497253907,
            "range": "80932.809 to 83190.161",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 42658.16579973992,
            "range": "41595.445 to 52475.607",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 63532.55370883349,
            "range": "63270.027 to 66784.492",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 37744.509800190295,
            "range": "36970.147 to 38499.200",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 53079.7963258786,
            "range": "51723.057 to 55407.401",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 43043.64038205242,
            "range": "41308.785 to 49011.118",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 66034.96979645436,
            "range": "62719.696 to 68631.641",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 43230.0093989071,
            "range": "42439.334 to 44384.039",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 64301.424722128664,
            "range": "62937.053 to 72809.529",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 42256.1565508581,
            "range": "41828.659 to 42907.376",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 58507.26703330278,
            "range": "57813.412 to 60862.528",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 36217.943441414885,
            "range": "35750.062 to 38173.326",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 53695.48292682927,
            "range": "51736.985 to 55230.281",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 43109.097503733734,
            "range": "41863.714 to 52119.188",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 59758.58582631426,
            "range": "58062.889 to 60317.067",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 42701.629567759446,
            "range": "42322.179 to 43282.936",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 61364.355238685675,
            "range": "58440.896 to 79498.913",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 85913.795,
            "range": "83958 to 86833",
            "unit": "ns/request",
            "extra": "p95 latency 100.5 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 57021.61,
            "range": "50327 to 58437",
            "unit": "ns/request",
            "extra": "p95 latency 63.2 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 65878.8575,
            "range": "63623 to 66866",
            "unit": "ns/request",
            "extra": "p95 latency 1208.4 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "2c159ad0a576fffc2aea7bd6a9a3b36f41b2abc6",
          "message": "Merge pull request #144 from Jotrorox/attiny85\n\nAdd the Digispark board and the attiny85 chip",
          "timestamp": "2026-11-03T16:47:36Z",
          "url": "https://github.com/Jotrorox/dodo/commit/2c159ad0a576fffc2aea7bd6a9a3b36f41b2abc6"
        },
        "date": 1794312425673,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 95.66636668911208,
            "range": "92.732 to 98.038",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 219.52448387277175,
            "range": "213.945 to 238.268",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 219.07761892726217,
            "range": "212.653 to 222.201",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 1654.5149320064131,
            "range": "1653.141 to 1677.558",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 779.1828935713953,
            "range": "772.952 to 828.504",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 13402.302900247107,
            "range": "12890.991 to 13844.527",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 52084.592222806095,
            "range": "50045.077 to 53646.924",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 5467.566838410146,
            "range": "5379.588 to 5536.385",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 836.8918640173373,
            "range": "827.338 to 840.514",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 332792.11202635913,
            "range": "327291.942 to 339533.631",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 6104.986544901066,
            "range": "6081.147 to 6158.294",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 5318626.833333333,
            "range": "5176581.472 to 5344979.111",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 28460.807702850878,
            "range": "28349.471 to 28554.935",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 179.962297,
            "range": "176.781 to 181.467",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 103.61873735938279,
            "range": "99.745 to 105.928",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.4107722324877037,
            "range": "1.396 to 1.449",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 93.32242888055005,
            "range": "90.838 to 95.314",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 201.190548,
            "range": "199.552 to 202.952",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 70.23584744519754,
            "range": "68.268 to 71.529",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.4105221392739873,
            "range": "1.366 to 1.422",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 60.17771025782758,
            "range": "59.162 to 60.807",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 431.01670942838473,
            "range": "420.414 to 452.091",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 848.9577091802848,
            "range": "845.913 to 864.095",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 549.4785340876034,
            "range": "539.567 to 557.891",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1227.9827549473762,
            "range": "1192.384 to 1271.958",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 71.65320683059495,
            "range": "69.334 to 72.098",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 181.794708,
            "range": "175.320 to 185.028",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 251.2868677813722,
            "range": "243.550 to 261.020",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 685.562539652701,
            "range": "674.247 to 712.969",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 1035.4068223053098,
            "range": "991.146 to 1051.492",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 3178.740215731195,
            "range": "3141.137 to 3877.985",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 338.03702868746666,
            "range": "324.338 to 400.027",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 640.4730649188515,
            "range": "627.300 to 645.563",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 1793.8987445225011,
            "range": "1728.918 to 1899.774",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1281.5143179881493,
            "range": "1246.366 to 1298.407",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 2790.7160853418773,
            "range": "2740.944 to 2904.979",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 23335.67208413002,
            "range": "22212.216 to 23739.137",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 29.894099186794573,
            "range": "29.734 to 32.197",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 21.58607518321204,
            "range": "21.468 to 21.996",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 93.17645368419403,
            "range": "91.094 to 96.660",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 19.058322134979953,
            "range": "18.121 to 19.245",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 465.7573017373713,
            "range": "453.042 to 506.074",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 45.927388619927,
            "range": "44.871 to 46.386",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 43.21004264943369,
            "range": "41.878 to 43.946",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 541.049406709494,
            "range": "529.227 to 554.564",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 77.60763464292864,
            "range": "76.212 to 94.647",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 41.13621444372937,
            "range": "40.135 to 41.654",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 2041.187736810344,
            "range": "2022.052 to 2133.834",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 80.89901721517134,
            "range": "77.602 to 83.199",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 76.41591026376317,
            "range": "74.386 to 82.419",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 14863.097507651946,
            "range": "14628.369 to 15260.974",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2191.893462580971,
            "range": "2119.834 to 2221.131",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 130.51571986222135,
            "range": "130.412 to 130.893",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 35.8865351853882,
            "range": "35.163 to 37.592",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 3.1878661768824483,
            "range": "3.103 to 3.205",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 49.96668207067471,
            "range": "48.483 to 52.249",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 24.61518138953236,
            "range": "24.027 to 25.060",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 102.23257222399823,
            "range": "99.873 to 104.912",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 85.59750032308658,
            "range": "84.683 to 86.786",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 107.74236676285322,
            "range": "107.023 to 114.501",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 98.90940890146211,
            "range": "96.439 to 129.095",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 103.29992014889285,
            "range": "100.272 to 124.727",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 87.72984396038929,
            "range": "85.652 to 93.362",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 102.79507756723389,
            "range": "100.868 to 106.043",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 85.96445750814854,
            "range": "85.305 to 88.318",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 248.9462280081562,
            "range": "245.181 to 310.109",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 404.3133904268474,
            "range": "397.532 to 410.796",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 196.25181134682475,
            "range": "194.359 to 204.966",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 363.1679711450393,
            "range": "360.655 to 372.049",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 250.7169168758333,
            "range": "247.008 to 254.625",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 404.0686474765885,
            "range": "396.454 to 493.627",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 251.78249504589894,
            "range": "245.873 to 255.740",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 406.695946318033,
            "range": "398.685 to 426.660",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 344.67511924982364,
            "range": "338.604 to 356.509",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 623.5323988941041,
            "range": "615.676 to 648.059",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 293.4044548651817,
            "range": "285.255 to 303.802",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 581.9110299251654,
            "range": "568.429 to 694.340",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 351.379273647776,
            "range": "343.742 to 358.301",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 632.7445362889592,
            "range": "626.057 to 658.223",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 340.7160182069226,
            "range": "335.781 to 348.073",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 624.438148463658,
            "range": "616.040 to 780.582",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 262.01828380993464,
            "range": "255.510 to 275.804",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 503.17657274356446,
            "range": "494.691 to 534.539",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 198.594392,
            "range": "195.536 to 201.498",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 364.2647263942981,
            "range": "358.826 to 376.623",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 263.67202099090315,
            "range": "259.875 to 269.696",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 494.4971393970806,
            "range": "488.319 to 498.550",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 267.0651458998717,
            "range": "260.777 to 288.086",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 511.4213761149021,
            "range": "499.929 to 520.928",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 357.2086650598334,
            "range": "340.240 to 413.141",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 567.2290802043349,
            "range": "549.268 to 595.186",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 202.790618,
            "range": "197.844 to 208.711",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 384.9402664311202,
            "range": "379.712 to 391.496",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 358.0424197699871,
            "range": "339.808 to 528.138",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 551.3435191842605,
            "range": "544.527 to 576.601",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 352.6890693747723,
            "range": "329.895 to 368.827",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 561.6931217374079,
            "range": "542.307 to 580.578",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 533.4850072887642,
            "range": "528.734 to 573.070",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 188.116918,
            "range": "185.235 to 214.873",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 542.2755709950487,
            "range": "535.630 to 553.971",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 231.11802014211668,
            "range": "228.497 to 238.575",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 551.092276857083,
            "range": "537.010 to 574.614",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 191.374985,
            "range": "187.151 to 196.786",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 531.8225500737111,
            "range": "528.450 to 540.695",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 186.039288,
            "range": "184.869 to 188.863",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1390.8685778308532,
            "range": "1353.240 to 1442.482",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2255.4520505634046,
            "range": "2217.712 to 2473.595",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1210.0695933022987,
            "range": "1191.554 to 1240.353",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 2030.782644059313,
            "range": "1983.569 to 2078.950",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1394.5575362550264,
            "range": "1357.331 to 1498.233",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2211.25485288392,
            "range": "2196.639 to 2478.594",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1378.6057746526717,
            "range": "1360.958 to 1409.721",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2241.5494749414097,
            "range": "2196.154 to 2323.813",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 1993.3967590172504,
            "range": "1976.128 to 2042.878",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 2962.813510647698,
            "range": "2907.844 to 3052.262",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1759.8971092907377,
            "range": "1723.280 to 1770.675",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 2792.2812018929244,
            "range": "2766.675 to 2818.672",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 1995.6849631945738,
            "range": "1987.284 to 2054.935",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 2975.485699837887,
            "range": "2930.190 to 3033.864",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 1981.5960829470791,
            "range": "1966.234 to 2011.869",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 2955.2599503390593,
            "range": "2936.862 to 3900.211",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1385.968455123985,
            "range": "1369.839 to 1438.338",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2489.2191544871957,
            "range": "2456.329 to 2524.841",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1190.437138114172,
            "range": "1159.013 to 1232.549",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 2025.0848538228258,
            "range": "1989.873 to 2097.113",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1407.8458146165365,
            "range": "1389.277 to 1663.514",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2503.0204407219067,
            "range": "2471.749 to 2668.425",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1396.4529304521106,
            "range": "1380.969 to 1648.432",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2485.054197448794,
            "range": "2473.190 to 2583.912",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1467.818798605133,
            "range": "1455.264 to 1493.780",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2314.969664833116,
            "range": "2281.190 to 2349.121",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1173.2161817783467,
            "range": "1153.830 to 1182.011",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2029.0593982614653,
            "range": "2024.948 to 2047.291",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1466.4119564601167,
            "range": "1433.840 to 1490.411",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2334.2807483516226,
            "range": "2317.336 to 2357.767",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1474.8355928218791,
            "range": "1445.479 to 1501.822",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2321.4316785714286,
            "range": "2301.558 to 2400.789",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 1974.7955773905373,
            "range": "1948.533 to 2044.853",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 225.51457420397182,
            "range": "223.905 to 228.444",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 1974.2564427794657,
            "range": "1951.340 to 2083.513",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 293.8758603546209,
            "range": "290.743 to 421.102",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 1996.201772344408,
            "range": "1955.527 to 2112.501",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 226.89327684743733,
            "range": "223.505 to 234.421",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 1974.4188459502382,
            "range": "1966.123 to 1997.716",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 226.39206298212028,
            "range": "224.735 to 228.428",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5181.131414855592,
            "range": "5152.283 to 5519.206",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 9887.066596300763,
            "range": "9827.224 to 10420.402",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4599.719078916036,
            "range": "4503.479 to 4786.305",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9330.821231161714,
            "range": "9299.311 to 9531.794",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5219.265637519364,
            "range": "5098.376 to 6915.695",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 9797.746626246822,
            "range": "9693.142 to 10646.096",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5211.7207345065035,
            "range": "5165.962 to 5439.634",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 10014.341959064328,
            "range": "9781.252 to 10401.581",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 7601.471359843645,
            "range": "7557.219 to 7886.335",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 13105.492630755185,
            "range": "12942.368 to 13380.190",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 6809.48311922158,
            "range": "6692.294 to 7063.974",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 12353.855118415944,
            "range": "12236.684 to 12472.756",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 7611.656248743011,
            "range": "7471.127 to 8025.179",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 13050.863798817338,
            "range": "12942.480 to 15919.727",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 7615.193501473459,
            "range": "7546.367 to 7780.436",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 13232.59244246862,
            "range": "13019.421 to 13695.327",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5249.364470525474,
            "range": "5232.462 to 5373.016",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 10557.498831155031,
            "range": "10449.164 to 10588.967",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4703.075168579203,
            "range": "4494.054 to 4833.404",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9663.81622336656,
            "range": "9289.851 to 9699.334",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5241.744041041831,
            "range": "5178.330 to 5392.778",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 10667.16038475613,
            "range": "10492.262 to 11049.594",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5260.638218923933,
            "range": "5190.521 to 5385.685",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 10647.619616709733,
            "range": "10515.420 to 11106.441",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5363.989770090699,
            "range": "5315.122 to 5769.842",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 10116.459440275807,
            "range": "10067.207 to 10216.256",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4595.094952770337,
            "range": "4548.253 to 4647.553",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9298.17484107466,
            "range": "9214.689 to 11315.676",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5395.595030526007,
            "range": "5334.650 to 5621.566",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 10144.98357654955,
            "range": "10084.630 to 10317.985",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5378.003340543797,
            "range": "5266.921 to 5424.667",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 10112.015198480152,
            "range": "10069.494 to 10253.358",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 15516.063592116812,
            "range": "14819.151 to 15762.291",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 236.64805530843236,
            "range": "234.019 to 240.435",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 15535.779149625743,
            "range": "15373.179 to 15710.607",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 308.2366345351819,
            "range": "306.142 to 311.115",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 15630.044502410876,
            "range": "14972.388 to 15960.025",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 237.12705077272722,
            "range": "229.176 to 241.626",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 15297.183966954792,
            "range": "14912.520 to 15963.276",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 238.01052631578946,
            "range": "226.351 to 309.642",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 40487.64080744112,
            "range": "39937.581 to 42358.238",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 55493.763337893295,
            "range": "55153.784 to 57269.181",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 36107.43295893296,
            "range": "35745.416 to 36437.088",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 51151.10771144278,
            "range": "50990.604 to 51390.862",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 40332.018682201684,
            "range": "39974.312 to 41173.718",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 55419.29780128027,
            "range": "55048.701 to 60465.603",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 40672.642983316975,
            "range": "39980.515 to 42202.475",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 55463.9301369863,
            "range": "55124.363 to 57810.909",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 61256.00738989063,
            "range": "59380.641 to 63492.553",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 81515.3771752327,
            "range": "79169.896 to 89437.376",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 54528.70079863092,
            "range": "54265.216 to 57102.795",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 75789.86981818182,
            "range": "73603.012 to 77745.377",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 59450.15559390279,
            "range": "58935.994 to 62879.006",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 80282.63955783656,
            "range": "78175.753 to 81966.715",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 59239.438273381296,
            "range": "58042.834 to 60371.949",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 78068.4449235594,
            "range": "77728.144 to 78468.218",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 41114.87058331591,
            "range": "40588.348 to 42839.286",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 61616.868239921336,
            "range": "60217.064 to 63954.274",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 36284.14907063197,
            "range": "36019.662 to 36690.575",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 51141.101269169754,
            "range": "50897.384 to 52062.654",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 41419.50853778214,
            "range": "40399.390 to 46522.351",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 60966.67875337129,
            "range": "60482.500 to 62244.489",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 41106.96985555788,
            "range": "38822.354 to 43939.313",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 61082.23667905824,
            "range": "60523.925 to 62037.739",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 41407.816305254375,
            "range": "40342.763 to 43150.827",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 57311.39572675293,
            "range": "56904.933 to 57685.005",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 37958.95173041894,
            "range": "37171.182 to 38955.604",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 52454.34399795239,
            "range": "51833.223 to 54101.943",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 41704.4418554007,
            "range": "41113.121 to 43271.588",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 58440.550300945826,
            "range": "57465.950 to 60101.873",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 41549.74904407325,
            "range": "41322.504 to 43439.037",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 59803.25667993178,
            "range": "57277.659 to 71802.371",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 90143.77500000001,
            "range": "82486 to 99525",
            "unit": "ns/request",
            "extra": "p95 latency 110.2 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 47631.075000000004,
            "range": "47163 to 51441",
            "unit": "ns/request",
            "extra": "p95 latency 55.5 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 62073.871875000004,
            "range": "61567 to 63762",
            "unit": "ns/request",
            "extra": "p95 latency 1130.9 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed1b5538a38dc678acd108eee8d5562b1baf24f1",
          "message": "Merge pull request #145 from Jotrorox/dependabot/npm_and_yarn/docs/npm_and_yarn-b7408c6a29\n\nbuild(deps): bump astro from 7.3.3 to 7.4.7 in /docs in the npm_and_yarn group across 1 directory",
          "timestamp": "2026-11-15T11:28:29Z",
          "url": "https://github.com/Jotrorox/dodo/commit/ed1b5538a38dc678acd108eee8d5562b1baf24f1"
        },
        "date": 1794743537820,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 116.03576275731078,
            "range": "114.779 to 118.803",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 254.37483101671825,
            "range": "246.868 to 258.608",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 213.12540849802184,
            "range": "212.004 to 218.848",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 1887.0941969859323,
            "range": "1870.395 to 1911.980",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 858.1910080862534,
            "range": "846.159 to 914.371",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 13521.994919446486,
            "range": "13410.271 to 13670.180",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 55065.516963292546,
            "range": "54306.391 to 56675.930",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 6547.520436495125,
            "range": "6493.376 to 6693.720",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 853.132707377401,
            "range": "848.774 to 865.133",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 411844.61475409835,
            "range": "402213.904 to 424411.404",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 6320.881594447452,
            "range": "6255.673 to 6369.232",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 6493940,
            "range": "6429605.931 to 6626638.379",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 29092.32952182952,
            "range": "28763.938 to 29684.112",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 174.678735,
            "range": "173.558 to 178.722",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 108.76620575385971,
            "range": "99.372 to 110.737",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.473055612985884,
            "range": "1.459 to 1.484",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 97.09162358419923,
            "range": "95.936 to 97.995",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 201.034053,
            "range": "198.356 to 204.874",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 73.14835237204402,
            "range": "72.077 to 75.040",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.4554877739754495,
            "range": "1.379 to 1.474",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 57.945572563227344,
            "range": "57.762 to 59.965",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 431.1985969994472,
            "range": "421.972 to 434.994",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 797.7340736660988,
            "range": "793.713 to 869.056",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 529.7243470845326,
            "range": "525.621 to 545.741",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1192.5328005717843,
            "range": "1174.710 to 1246.468",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 72.79223719117084,
            "range": "69.385 to 73.680",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 184.958963,
            "range": "180.204 to 190.297",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 245.91394222944433,
            "range": "240.065 to 256.925",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 690.2078860330184,
            "range": "678.647 to 709.419",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 873.1883623452417,
            "range": "869.515 to 892.198",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 3340.439269375559,
            "range": "3289.792 to 3379.025",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 325.0633734377395,
            "range": "322.340 to 336.279",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 631.5041183077499,
            "range": "628.608 to 650.835",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 1842.6687753744925,
            "range": "1764.513 to 1865.235",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1267.7271121419085,
            "range": "1233.095 to 1285.641",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 2897.6562823779786,
            "range": "2784.918 to 2912.891",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 23270.548497752545,
            "range": "23078.172 to 23589.213",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 30.28281522219653,
            "range": "29.858 to 32.130",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 20.46023035406257,
            "range": "20.328 to 21.650",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 93.71926407455601,
            "range": "92.390 to 98.148",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 18.0630999780029,
            "range": "17.823 to 18.370",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 464.4329943127941,
            "range": "439.708 to 496.608",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 51.81115895820178,
            "range": "49.746 to 52.676",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 34.03487626679408,
            "range": "33.705 to 35.387",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 516.6190203245784,
            "range": "513.845 to 517.737",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 72.18759898401315,
            "range": "71.678 to 72.984",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 39.415762584253194,
            "range": "39.126 to 42.111",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 1936.8563272713525,
            "range": "1914.591 to 2025.565",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 78.81346096905547,
            "range": "78.192 to 83.311",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 100.25449237800768,
            "range": "99.185 to 105.028",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 14795.587852177096,
            "range": "14524.475 to 15814.357",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2127.8393304789583,
            "range": "2112.136 to 2213.534",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 131.34995061430587,
            "range": "130.315 to 135.937",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 33.99742363167595,
            "range": "33.699 to 34.146",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 3.0048979100664543,
            "range": "2.987 to 3.030",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 48.29051015033514,
            "range": "48.139 to 49.315",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 23.92593673382465,
            "range": "23.875 to 24.240",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 100.04948619593196,
            "range": "99.234 to 108.439",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 84.81040445396931,
            "range": "84.104 to 86.362",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 108.10730567865127,
            "range": "106.711 to 112.117",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 98.17420405827691,
            "range": "97.179 to 99.943",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 101.72658964718771,
            "range": "99.969 to 106.276",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 85.95021106565893,
            "range": "85.181 to 87.520",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 102.0083468646666,
            "range": "101.057 to 104.641",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 87.13620417718441,
            "range": "85.467 to 87.555",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 248.18766895065826,
            "range": "242.511 to 254.106",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 401.74114863728994,
            "range": "394.856 to 403.106",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 201.510908,
            "range": "195.797 to 205.701",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 364.4207641363391,
            "range": "359.455 to 441.652",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 253.12267117583832,
            "range": "248.694 to 335.555",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 405.14226056000547,
            "range": "391.627 to 416.218",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 257.7886848717853,
            "range": "250.083 to 262.638",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 412.77490414254567,
            "range": "399.851 to 418.937",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 342.6678879567104,
            "range": "333.510 to 348.485",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 622.5495705912616,
            "range": "619.053 to 637.274",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 286.9386919866935,
            "range": "285.087 to 289.158",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 569.8722854882336,
            "range": "565.189 to 585.221",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 343.81631556900794,
            "range": "333.777 to 348.397",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 624.8523886469884,
            "range": "611.802 to 628.589",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 340.7616182783533,
            "range": "333.145 to 348.471",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 623.3064005148133,
            "range": "616.351 to 638.370",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 277.7151002450964,
            "range": "274.359 to 288.330",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 503.12635648433314,
            "range": "498.927 to 522.232",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 214.27216047071408,
            "range": "210.465 to 218.969",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 383.9003452178296,
            "range": "373.978 to 396.034",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 277.5503161777985,
            "range": "276.209 to 279.870",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 507.59528153204514,
            "range": "501.784 to 513.572",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 275.249289803297,
            "range": "271.476 to 284.817",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 506.0861387270026,
            "range": "497.652 to 515.243",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 346.2836054167798,
            "range": "333.885 to 365.990",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 563.004663170258,
            "range": "548.546 to 577.081",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 190.971646,
            "range": "189.679 to 199.583",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 368.17518176313024,
            "range": "363.570 to 372.249",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 341.9845168716666,
            "range": "335.134 to 378.842",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 563.5315306975466,
            "range": "539.923 to 573.145",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 345.5222337763211,
            "range": "330.790 to 357.181",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 552.8579875482592,
            "range": "545.796 to 574.433",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 535.515801850119,
            "range": "532.897 to 578.447",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 192.885153,
            "range": "187.062 to 196.409",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 562.7537773354405,
            "range": "538.832 to 644.484",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 237.81625757382125,
            "range": "233.722 to 267.242",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 559.4329438111172,
            "range": "549.321 to 563.263",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 197.168887,
            "range": "194.581 to 200.510",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 554.1648838160809,
            "range": "535.189 to 565.253",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 194.192274,
            "range": "191.326 to 195.754",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1389.91190199584,
            "range": "1378.056 to 1408.371",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2231.1904935514744,
            "range": "2163.762 to 2264.415",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1215.642095036108,
            "range": "1179.268 to 1249.690",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 2019.6657174042468,
            "range": "1983.201 to 2082.126",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1412.4652697515803,
            "range": "1354.907 to 1441.758",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2256.9319929036074,
            "range": "2185.146 to 2286.172",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1355.7396591837155,
            "range": "1349.864 to 1363.255",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2176.1098474279274,
            "range": "2161.536 to 2236.826",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 1967.7432094864782,
            "range": "1948.672 to 2008.384",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 2941.8548042387724,
            "range": "2919.838 to 2982.471",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1750.578834747032,
            "range": "1726.979 to 1817.532",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 2817.759244054564,
            "range": "2756.769 to 2840.627",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 1975.1027050119424,
            "range": "1960.273 to 2003.119",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 2913.8723856942293,
            "range": "2893.349 to 2923.294",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 1975.509024590895,
            "range": "1968.978 to 2011.903",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 2937.0709595331764,
            "range": "2874.507 to 2948.929",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1384.4949215143122,
            "range": "1371.718 to 1765.666",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2513.3555298708725,
            "range": "2483.745 to 2551.070",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1182.6656788592684,
            "range": "1162.175 to 1192.723",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 1993.6020866419158,
            "range": "1979.906 to 2016.868",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1378.219737337465,
            "range": "1369.027 to 1389.011",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2481.5264915264916,
            "range": "2459.770 to 2583.841",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1373.789832665795,
            "range": "1360.941 to 1386.512",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2492.526983139426,
            "range": "2471.464 to 2536.588",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1480.7604381810088,
            "range": "1454.288 to 1482.683",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2346.8070255634866,
            "range": "2326.590 to 2374.200",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1166.9600985018528,
            "range": "1154.063 to 1203.655",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2037.8656094431615,
            "range": "2017.487 to 2065.443",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1472.0876668283959,
            "range": "1461.537 to 1488.071",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2327.783454033035,
            "range": "2312.567 to 2380.271",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1466.2235074680818,
            "range": "1453.681 to 1475.900",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2342.818424251006,
            "range": "2301.697 to 2396.461",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 1969.8634237050078,
            "range": "1942.424 to 2092.039",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 225.1175773426692,
            "range": "222.424 to 227.809",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 1973.6739627250877,
            "range": "1966.243 to 2021.057",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 292.54076666107903,
            "range": "290.784 to 297.632",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 1966.8886295165698,
            "range": "1940.507 to 2009.458",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 226.34552441717233,
            "range": "222.700 to 231.161",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 1976.3347465832305,
            "range": "1964.991 to 2007.153",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 227.4201678864757,
            "range": "224.781 to 228.279",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5234.327650358194,
            "range": "5093.194 to 5332.120",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 9857.425328849768,
            "range": "9708.676 to 10144.649",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4570.546237200973,
            "range": "4480.689 to 4609.067",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9295.695571182416,
            "range": "9196.010 to 9382.380",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5170.891257091353,
            "range": "5126.116 to 5246.573",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 9778.78117048346,
            "range": "9693.358 to 9834.485",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5172.852030947775,
            "range": "5161.062 to 5235.022",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 9731.621835597693,
            "range": "9711.728 to 10076.604",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 7523.967399661695,
            "range": "7455.047 to 7842.085",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 13009.40895464025,
            "range": "12893.869 to 13071.854",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 6931.1728321201845,
            "range": "6713.555 to 7046.691",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 12340.289690341608,
            "range": "12297.292 to 12788.325",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 7632.912140878212,
            "range": "7518.424 to 10649.343",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 13029.165193700577,
            "range": "12900.175 to 19306.005",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 7650,
            "range": "7556.892 to 8039.719",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 13234.626443569554,
            "range": "12935.967 to 13742.713",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5248.813866138035,
            "range": "5179.202 to 5324.851",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 10606.62133754493,
            "range": "10492.672 to 10921.142",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4589.261446032732,
            "range": "4520.574 to 4871.274",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9497.233267992158,
            "range": "9273.939 to 9701.893",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5265.589635142008,
            "range": "5210.162 to 6754.945",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 10683.185481185481,
            "range": "10608.704 to 11425.813",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5237.735257111597,
            "range": "5187.200 to 5286.127",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 10655.61791831357,
            "range": "10564.928 to 10681.239",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5381.221406469761,
            "range": "5328.989 to 5532.852",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 10189.201449713077,
            "range": "10003.103 to 10478.344",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4550.667377848636,
            "range": "4511.013 to 4639.239",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9394.293552430023,
            "range": "9211.748 to 9749.172",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5375.377451389469,
            "range": "5356.951 to 5524.493",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 10114.374796167958,
            "range": "10048.535 to 10496.410",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5381.86489759385,
            "range": "5273.969 to 5633.582",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 10288.137380355223,
            "range": "10079.365 to 10457.621",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 15898.722345307802,
            "range": "15794.588 to 16697.760",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 244.34474581745286,
            "range": "239.428 to 254.034",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 16074.3331,
            "range": "15857.692 to 16311.554",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 317.7776727725725,
            "range": "312.026 to 320.546",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 16111.334947724477,
            "range": "15755.434 to 16399.959",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 246.25424183139387,
            "range": "238.040 to 287.325",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 15646.4663,
            "range": "14928.355 to 16378.730",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 242.2577795575782,
            "range": "233.946 to 244.581",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 42768.88284518829,
            "range": "41986.978 to 52805.058",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 58908.00267697799,
            "range": "58057.014 to 62909.690",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 38167.564132553605,
            "range": "37978.012 to 38567.510",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 54367.95308310992,
            "range": "53718.175 to 54923.775",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 43332.66604477612,
            "range": "42532.032 to 43609.765",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 59058.60841913991,
            "range": "58829.219 to 59940.523",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 42636.876834716015,
            "range": "42257.957 to 42995.331",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 58265.380227001195,
            "range": "57999.993 to 59196.621",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 61694.681995792,
            "range": "61096.745 to 63300.061",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 82800.02420330778,
            "range": "82255.487 to 83189.092",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 56571.36174923886,
            "range": "55545.735 to 57473.785",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 77556.3975720789,
            "range": "77098.149 to 78326.372",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 61955.2008119925,
            "range": "61292.623 to 62456.271",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 82787.71589486858,
            "range": "81646.093 to 83510.199",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 60985.14626682986,
            "range": "59598.446 to 62241.147",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 81551.93298555377,
            "range": "80264.018 to 84016.796",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 43459.25536842105,
            "range": "43280.172 to 43760.343",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 64743.7694094227,
            "range": "61794.319 to 66914.861",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 38446.8570324575,
            "range": "36508.567 to 38964.006",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 54066.46340165025,
            "range": "53314.505 to 54260.098",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 42928.63258646944,
            "range": "41652.885 to 56674.533",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 63759.291861552854,
            "range": "61121.956 to 65010.762",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 42933.75688570809,
            "range": "42671.527 to 43493.925",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 64150.50708215297,
            "range": "63093.287 to 65275.706",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 44728.49326859413,
            "range": "43619.794 to 46119.748",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 61419.33303756285,
            "range": "60793.562 to 62849.162",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 38693.795926065635,
            "range": "38178.129 to 39772.563",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 53984.12217687075,
            "range": "53693.926 to 54417.291",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 44321.37566362285,
            "range": "44014.602 to 45688.334",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 61114.75178849145,
            "range": "60290.102 to 65135.875",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 43597.667656415695,
            "range": "43208.948 to 44537.320",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 60194.62358882947,
            "range": "59739.128 to 60856.851",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 100640.34999999999,
            "range": "84820 to 103112",
            "unit": "ns/request",
            "extra": "p95 latency 116.2 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 53451.955,
            "range": "49311 to 57095",
            "unit": "ns/request",
            "extra": "p95 latency 60.2 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 65463.3375,
            "range": "64573 to 66074",
            "unit": "ns/request",
            "extra": "p95 latency 1166.9 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed1b5538a38dc678acd108eee8d5562b1baf24f1",
          "message": "Merge pull request #145 from Jotrorox/dependabot/npm_and_yarn/docs/npm_and_yarn-b7408c6a29\n\nbuild(deps): bump astro from 7.3.3 to 7.4.7 in /docs in the npm_and_yarn group across 1 directory",
          "timestamp": "2026-11-15T11:28:29Z",
          "url": "https://github.com/Jotrorox/dodo/commit/ed1b5538a38dc678acd108eee8d5562b1baf24f1"
        },
        "date": 1796562016645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 121.90293460467673,
            "range": "117.667 to 124.269",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 260.6697939422162,
            "range": "257.590 to 267.358",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 219.06942962913016,
            "range": "217.360 to 223.595",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 2300.2505262691398,
            "range": "2251.571 to 2315.563",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 1099.5982166509489,
            "range": "1065.261 to 1113.071",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 17739.9477,
            "range": "17045.440 to 17833.199",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 68354.05823223571,
            "range": "67419.835 to 68944.979",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 6331.351571083278,
            "range": "6227.073 to 6381.120",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 1012.8907945817332,
            "range": "1009.502 to 1027.822",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 391381.7286012526,
            "range": "377033.969 to 398877.681",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 7402.560016386727,
            "range": "7322.710 to 7442.703",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 6247552,
            "range": "6149965.545 to 6488811.970",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 34129.447939818776,
            "range": "33974.009 to 34450.857",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 212.09299097548637,
            "range": "209.535 to 214.126",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 123.43375311894614,
            "range": "122.224 to 126.567",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.6803631520308897,
            "range": "1.664 to 1.698",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 111.56635276704513,
            "range": "111.026 to 112.444",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 231.99048044080232,
            "range": "231.114 to 233.472",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 84.49158282632006,
            "range": "83.360 to 85.758",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.66197231,
            "range": "1.651 to 1.691",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 69.56468728863764,
            "range": "68.315 to 69.764",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 492.857784238784,
            "range": "485.786 to 508.057",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 963.6741819112443,
            "range": "949.407 to 975.253",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 635.0172535772332,
            "range": "620.299 to 648.170",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1419.6874351615566,
            "range": "1406.789 to 1429.733",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 82.47811291199395,
            "range": "80.433 to 83.381",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 209.33612479699806,
            "range": "202.706 to 216.667",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 292.8503348369824,
            "range": "287.256 to 296.369",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 825.4407417191883,
            "range": "807.802 to 860.137",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 1005.3693650622291,
            "range": "999.811 to 1009.862",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 3864.441464160171,
            "range": "3840.791 to 3885.564",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 395.52760503502856,
            "range": "391.513 to 397.191",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 785.4004874880671,
            "range": "778.322 to 791.243",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 2149.2094730104545,
            "range": "2116.805 to 2187.630",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1526.9708478450573,
            "range": "1505.089 to 1584.822",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 3474.8636948513213,
            "range": "3463.835 to 3503.436",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 27944.339027214824,
            "range": "27415.212 to 28211.392",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 33.454582882626326,
            "range": "32.827 to 33.585",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 24.985240936028806,
            "range": "24.560 to 25.084",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 120.9292802496989,
            "range": "117.655 to 127.830",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 23.607778292701276,
            "range": "23.477 to 24.011",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 527.9186248149277,
            "range": "517.662 to 540.155",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 59.85409157386999,
            "range": "59.541 to 60.786",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 41.14417329046958,
            "range": "40.908 to 41.517",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 626.1166408301433,
            "range": "601.487 to 634.484",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 88.79941868839686,
            "range": "87.025 to 90.604",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 47.415445700370476,
            "range": "46.565 to 47.759",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 2327.010101010101,
            "range": "2285.690 to 2360.108",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 92.0333728713544,
            "range": "89.764 to 96.047",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 89.79475564972624,
            "range": "88.792 to 90.606",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 17432.5738,
            "range": "17317.245 to 17577.679",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2570.6093949941137,
            "range": "2544.687 to 2610.216",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 160.482379,
            "range": "158.218 to 161.474",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 43.255378597882824,
            "range": "43.091 to 43.988",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 3.7742535651824847,
            "range": "3.753 to 3.842",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 65.73947406967172,
            "range": "65.301 to 65.908",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 29.332895962590655,
            "range": "29.218 to 29.561",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 126.34043144723404,
            "range": "121.652 to 131.017",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 105.36105904743799,
            "range": "103.198 to 107.460",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 133.2044291950072,
            "range": "129.581 to 137.628",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 122.10959989138664,
            "range": "119.722 to 126.203",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 125.73847983936912,
            "range": "123.521 to 128.983",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 106.51368585940651,
            "range": "104.919 to 108.272",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 127.21852484470088,
            "range": "125.447 to 131.618",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 107.28702889324244,
            "range": "105.920 to 109.009",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 305.30254653339455,
            "range": "296.623 to 309.113",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 497.75692957268166,
            "range": "484.453 to 505.280",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 242.48257536739658,
            "range": "238.794 to 249.568",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 450.3476353244939,
            "range": "443.497 to 455.858",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 311.0103409484955,
            "range": "309.524 to 315.487",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 501.00709149402803,
            "range": "493.745 to 507.904",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 309.20609309325516,
            "range": "302.591 to 315.471",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 502.6821864723692,
            "range": "492.979 to 514.076",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 418.04234782228167,
            "range": "408.456 to 422.034",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 759.8192056725743,
            "range": "750.013 to 767.599",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 352.7453731368839,
            "range": "348.946 to 356.885",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 693.0544725677469,
            "range": "690.310 to 700.907",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 419.9417736746285,
            "range": "413.294 to 428.044",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 765.4537260158438,
            "range": "758.194 to 769.712",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 422.7500458196664,
            "range": "407.370 to 428.684",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 760.2212158219689,
            "range": "752.516 to 768.825",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 319.11472031748116,
            "range": "306.569 to 330.239",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 607.1218313020482,
            "range": "599.778 to 616.381",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 240.34976029044788,
            "range": "237.931 to 247.173",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 439.1013628732992,
            "range": "437.402 to 442.932",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 310.98380042883997,
            "range": "302.208 to 318.310",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 594.0574833465746,
            "range": "585.938 to 604.434",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 318.30461907655297,
            "range": "316.987 to 324.528",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 607.9455826928213,
            "range": "602.336 to 616.119",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 425.9181673169365,
            "range": "416.183 to 431.501",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 681.9095767268121,
            "range": "676.313 to 694.034",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 236.05087061781833,
            "range": "232.744 to 243.512",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 451.1185177009853,
            "range": "444.488 to 458.165",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 416.0360046384543,
            "range": "401.732 to 428.867",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 674.4933932047334,
            "range": "652.337 to 698.798",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 411.99568927337685,
            "range": "390.101 to 419.736",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 656.4072243896363,
            "range": "642.307 to 677.993",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 611.8213218625351,
            "range": "603.423 to 619.195",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 214.79488251752772,
            "range": "210.433 to 217.875",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 628.2950534113396,
            "range": "622.545 to 634.394",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 265.7098445802656,
            "range": "261.137 to 269.056",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 623.8412959653907,
            "range": "615.000 to 636.652",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 220.30694198890853,
            "range": "211.402 to 223.418",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 630.7809663577342,
            "range": "623.268 to 638.678",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 221.1088504232354,
            "range": "214.035 to 224.173",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1685.4872331272302,
            "range": "1651.149 to 2091.182",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2688.1198788694483,
            "range": "2639.004 to 2729.836",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1431.3386124767521,
            "range": "1425.734 to 1465.415",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 2440.455878343207,
            "range": "2413.816 to 2479.180",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1655.916332869765,
            "range": "1621.457 to 1711.313",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2653.267830860416,
            "range": "2618.244 to 2698.165",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1603.0688955029152,
            "range": "1595.665 to 1643.669",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2603.2004719764013,
            "range": "2590.004 to 2639.555",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 2319.130002862186,
            "range": "2247.358 to 2340.656",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 3410.1269215817933,
            "range": "3398.210 to 3484.652",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 2051.8001840055204,
            "range": "2029.775 to 2084.504",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 3269.6293939926786,
            "range": "3208.204 to 3319.824",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 2363.5894149194387,
            "range": "2348.605 to 2413.949",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 3524.0589769101452,
            "range": "3468.809 to 3557.898",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 2387.1979603729606,
            "range": "2328.147 to 2417.788",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 3529.655158248196,
            "range": "3469.792 to 3579.086",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1720.328309467835,
            "range": "1714.946 to 1733.004",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 3121.535995649134,
            "range": "3061.657 to 3198.937",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1464.2013923168502,
            "range": "1444.380 to 1478.760",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 2469.5540780258334,
            "range": "2454.299 to 2492.903",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1709.2754225782364,
            "range": "1698.527 to 1727.015",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 3078.5538140346503,
            "range": "3058.638 to 3173.446",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1705.2919367383977,
            "range": "1675.099 to 1723.150",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 3057.1703751182736,
            "range": "3024.800 to 3091.341",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1763.8602975485446,
            "range": "1696.232 to 1770.347",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2747.353767156289,
            "range": "2707.423 to 2811.685",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1371.9746610727784,
            "range": "1349.519 to 1422.247",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2382.806445314883,
            "range": "2360.448 to 2419.831",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1712.9885816327408,
            "range": "1697.120 to 1759.331",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2717.054777281465,
            "range": "2674.463 to 2780.217",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1690.695441634441,
            "range": "1673.613 to 1722.154",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2665.6289554246805,
            "range": "2644.361 to 2705.129",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 2356.3993765716073,
            "range": "2337.276 to 2385.851",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 268.338545099832,
            "range": "263.954 to 272.267",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 2440.1256572091006,
            "range": "2358.778 to 2481.197",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 354.54727695982973,
            "range": "350.696 to 358.967",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 2425.6219833183204,
            "range": "2380.147 to 2473.261",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 277.5033808497056,
            "range": "271.050 to 284.322",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 2427.4249517872086,
            "range": "2346.857 to 2475.110",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 273.97609859246217,
            "range": "269.595 to 278.259",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 6411.155549873758,
            "range": "6072.541 to 6476.598",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 12001.642938873832,
            "range": "11952.727 to 12127.782",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 5565.96533604776,
            "range": "5485.048 to 5619.009",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 11428.629917657823,
            "range": "11297.706 to 11506.772",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 6498.777354807223,
            "range": "6446.833 to 6581.164",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 12291.90923086397,
            "range": "12188.578 to 12420.264",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 6521.499282448353,
            "range": "6256.859 to 6628.118",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 12257.171226063168,
            "range": "12166.427 to 12424.791",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 9395.584380195825,
            "range": "9270.588 to 9430.124",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 16171.4963,
            "range": "16063.922 to 16356.216",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 8309.171506577315,
            "range": "8254.790 to 8401.238",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 15262.369639728844,
            "range": "15042.517 to 15546.777",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 9155.056053811659,
            "range": "9119.476 to 9274.693",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 15955.719175356206,
            "range": "15710.456 to 16126.427",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 9145.59439192874,
            "range": "8953.995 to 9300.799",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 15739.699477765469,
            "range": "15641.359 to 15980.310",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 6280.8266285031295,
            "range": "6231.303 to 6390.387",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 12618.843080856504,
            "range": "12483.118 to 12813.426",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 5360.7675154813805,
            "range": "5201.867 to 5516.955",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 10946.246880971114,
            "range": "10729.070 to 11167.855",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 6053.563179216771,
            "range": "5979.859 to 6171.490",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 12201.472513485665,
            "range": "12045.284 to 12466.215",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5979.175595598017,
            "range": "5874.766 to 6032.205",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 12040.429024971,
            "range": "11932.554 to 12184.896",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 6395.966509357201,
            "range": "6292.000 to 6526.020",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 12093.82240028703,
            "range": "11918.435 to 12352.335",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 5456.645392998679,
            "range": "5357.841 to 5525.643",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 11095.532385204784,
            "range": "10950.778 to 11231.873",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 6293.756077770496,
            "range": "6237.934 to 6390.990",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 12025.499359482706,
            "range": "11823.921 to 12193.387",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 6428.670294274009,
            "range": "6329.258 to 6495.756",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 12087.016991171846,
            "range": "11915.519 to 12460.916",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 18102.4955,
            "range": "17605.408 to 18234.354",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 273.1334507282788,
            "range": "268.074 to 276.948",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 17891.3947,
            "range": "17634.822 to 18468.210",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 354.8920750791384,
            "range": "349.492 to 358.725",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 18115.4544,
            "range": "17637.181 to 18953.373",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 276.44670931247447,
            "range": "268.581 to 279.071",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 18277.9172,
            "range": "17855.352 to 18539.591",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 275.27597693372377,
            "range": "273.706 to 278.339",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 50252.5121836926,
            "range": "48858.626 to 50810.010",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 68007.99273207797,
            "range": "66823.106 to 69543.909",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 45268.52968897267,
            "range": "43963.779 to 45418.314",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 63038.38031319911,
            "range": "62487.174 to 63950.222",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 49150.55672570608,
            "range": "48051.448 to 50061.704",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 65548.1450463293,
            "range": "64670.787 to 67048.805",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 47624.44170096022,
            "range": "46717.484 to 48188.557",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 64710.21280160858,
            "range": "63832.565 to 66840.944",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 68127.13801452784,
            "range": "67075.120 to 70035.103",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 90996.28374299267,
            "range": "89895.715 to 93563.694",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 63513.12723351818,
            "range": "62762.374 to 65107.900",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 87530.25065731815,
            "range": "86990.635 to 89319.675",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 69432.09738472127,
            "range": "67973.808 to 73347.521",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 92293.37298294145,
            "range": "90963.911 to 94783.420",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 68746.52626262626,
            "range": "66081.771 to 69891.272",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 92266.96185286103,
            "range": "88620.327 to 93573.827",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 49814.51447105788,
            "range": "47924.648 to 51713.012",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 74522.36079249218,
            "range": "72567.152 to 75302.751",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 43266.04790419162,
            "range": "42606.395 to 44784.451",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 61709.12177470107,
            "range": "59525.120 to 63134.470",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 48392.3715285881,
            "range": "47724.761 to 49815.512",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 72489.8854718982,
            "range": "71020.693 to 73456.453",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 49755.05131860299,
            "range": "48502.777 to 50256.793",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 73598.41534582133,
            "range": "72846.039 to 74936.408",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 49657.896586345385,
            "range": "48467.723 to 50541.213",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 69123.40062219149,
            "range": "68102.634 to 70641.073",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 43634.40450928382,
            "range": "42232.779 to 44582.289",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 60766.50434001796,
            "range": "60140.209 to 62347.278",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 47120.33244487521,
            "range": "46049.960 to 49333.187",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 65548.97537437604,
            "range": "63937.070 to 67407.667",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 48677.34951911799,
            "range": "47926.009 to 50293.465",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 68255.65288394719,
            "range": "67034.489 to 69529.843",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 97940.235,
            "range": "96802 to 115070",
            "unit": "ns/request",
            "extra": "p95 latency 124.1 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 58490.4,
            "range": "55513 to 61028",
            "unit": "ns/request",
            "extra": "p95 latency 67.3 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 71894.725625,
            "range": "71441 to 72644",
            "unit": "ns/request",
            "extra": "p95 latency 1297.0 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed1b5538a38dc678acd108eee8d5562b1baf24f1",
          "message": "Merge pull request #145 from Jotrorox/dependabot/npm_and_yarn/docs/npm_and_yarn-b7408c6a29\n\nbuild(deps): bump astro from 7.3.3 to 7.4.7 in /docs in the npm_and_yarn group across 1 directory",
          "timestamp": "2026-11-15T11:28:29Z",
          "url": "https://github.com/Jotrorox/dodo/commit/ed1b5538a38dc678acd108eee8d5562b1baf24f1"
        },
        "date": 1797380112939,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 153.1681908845129,
            "range": "152.745 to 153.420",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 338.88002231590207,
            "range": "336.557 to 339.890",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 296.8701788466692,
            "range": "296.537 to 298.872",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 2718.494848868384,
            "range": "2714.600 to 2731.939",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 1490.2435405302265,
            "range": "1487.116 to 1498.766",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 23688.278262950113,
            "range": "23671.594 to 23754.082",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 94724.49713467048,
            "range": "94641.339 to 94817.028",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 7483.218413028929,
            "range": "7469.373 to 7563.073",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 1442.0047572694737,
            "range": "1438.067 to 1457.879",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 475300.57446808513,
            "range": "473771.154 to 477978.414",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 9641.882104251741,
            "range": "9630.507 to 9830.294",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 7699388.04,
            "range": "7644795.360 to 7750150.920",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 43872.18605164423,
            "range": "43753.526 to 43914.631",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 246.91136578855145,
            "range": "246.672 to 247.337",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 108.20465029076615,
            "range": "107.217 to 109.683",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.64097059,
            "range": "1.639 to 1.646",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 136.11854877904608,
            "range": "135.825 to 141.604",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 318.0915697604294,
            "range": "317.022 to 320.322",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 62.96455266103056,
            "range": "62.508 to 63.549",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.64068917,
            "range": "1.639 to 1.655",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 82.13009072614011,
            "range": "81.754 to 82.257",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 593.9962525611992,
            "range": "592.871 to 595.402",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 1195.3282782430026,
            "range": "1189.895 to 1203.569",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 707.2550637099012,
            "range": "706.582 to 719.259",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1713.4401683858187,
            "range": "1707.310 to 1731.524",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 107.38032242815567,
            "range": "105.827 to 108.726",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 279.1087940632873,
            "range": "273.411 to 289.569",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 391.19713470181455,
            "range": "389.598 to 396.416",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 1086.0615357254012,
            "range": "1082.390 to 1094.512",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 1412.6330506190875,
            "range": "1405.781 to 1431.101",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 5225.001199134537,
            "range": "5199.404 to 5261.102",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 512.6380492344969,
            "range": "511.436 to 513.396",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 971.902894266465,
            "range": "970.659 to 973.460",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 2672.48013227083,
            "range": "2668.441 to 2719.763",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1943.113066281915,
            "range": "1940.551 to 1946.835",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 4117.674504313451,
            "range": "4114.904 to 4152.659",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 37369.7,
            "range": "37336.692 to 37792.333",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 47.89793823875811,
            "range": "47.652 to 48.138",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 39.01878045277481,
            "range": "38.828 to 40.656",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 133.70453037373176,
            "range": "133.346 to 134.711",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 30.67849324561048,
            "range": "30.479 to 30.753",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 642.7762114450973,
            "range": "640.928 to 668.449",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 68.30855316210558,
            "range": "67.877 to 69.164",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 49.281593928923854,
            "range": "49.180 to 52.414",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 886.247580941128,
            "range": "884.178 to 900.992",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 79.57683902327462,
            "range": "79.362 to 80.231",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 55.37667063454812,
            "range": "55.205 to 55.711",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 3355.0644960166264,
            "range": "3341.281 to 3374.561",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 123.0903571894564,
            "range": "122.913 to 123.431",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 125.77211532531219,
            "range": "125.515 to 129.492",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 26261.298983481574,
            "range": "26130.320 to 26524.791",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 3572.860605844872,
            "range": "3548.406 to 3641.105",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 237.38479893120476,
            "range": "232.558 to 241.137",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 62.798226990463725,
            "range": "61.912 to 63.610",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 4.875213821931028,
            "range": "4.855 to 4.944",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 97.64914622940964,
            "range": "97.196 to 98.062",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 46.756133030933796,
            "range": "46.573 to 47.124",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 173.822266,
            "range": "171.227 to 174.486",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 129.69338041447136,
            "range": "128.583 to 131.002",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 194.09347,
            "range": "190.381 to 195.308",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 154.97076477122954,
            "range": "152.089 to 158.553",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 174.226748,
            "range": "163.645 to 176.618",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 130.1695891000396,
            "range": "129.326 to 132.357",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 175.665336,
            "range": "174.862 to 177.098",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 131.45915897721358,
            "range": "130.344 to 132.157",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 442.06138439374445,
            "range": "439.139 to 445.356",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 664.307945757032,
            "range": "653.723 to 666.531",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 381.67348889339655,
            "range": "378.156 to 386.868",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 619.3071323364509,
            "range": "615.393 to 622.803",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 449.67314098053015,
            "range": "439.983 to 452.245",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 665.2700289559727,
            "range": "660.882 to 671.543",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 446.691311688608,
            "range": "442.309 to 456.721",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 666.3163511591802,
            "range": "664.245 to 667.353",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 618.2860068162454,
            "range": "611.160 to 623.160",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 1001.8632897770946,
            "range": "997.213 to 1006.512",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 556.2180115284709,
            "range": "551.232 to 564.113",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 941.4776083102986,
            "range": "929.353 to 950.495",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 621.4632846469802,
            "range": "614.721 to 625.287",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 1004.3341902832985,
            "range": "997.362 to 1020.607",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 622.2885375967426,
            "range": "611.369 to 639.585",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 1003.6418772881655,
            "range": "995.813 to 1013.065",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 471.04397305305366,
            "range": "466.619 to 474.006",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 784.964169596981,
            "range": "775.706 to 795.769",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 381.7438560068354,
            "range": "375.825 to 386.741",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 617.9290930756985,
            "range": "614.885 to 621.704",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 469.2402285803368,
            "range": "468.078 to 478.710",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 783.2433482833104,
            "range": "778.068 to 791.556",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 473.56499850808615,
            "range": "471.444 to 479.635",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 783.792129905657,
            "range": "782.066 to 792.170",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 607.6027799162267,
            "range": "602.793 to 610.122",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 878.000970860933,
            "range": "873.358 to 884.239",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 381.47485888620395,
            "range": "378.033 to 384.757",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 621.1822615489697,
            "range": "617.485 to 624.189",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 603.77390966551,
            "range": "597.502 to 604.872",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 877.0462452992535,
            "range": "872.139 to 885.039",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 606.1774625865535,
            "range": "600.256 to 618.869",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 874.1340285926492,
            "range": "869.801 to 879.210",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 1056.6182925911996,
            "range": "1043.772 to 1076.155",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 268.2532696708391,
            "range": "267.290 to 270.719",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 1075.7704608811193,
            "range": "1066.008 to 1089.800",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 323.3272196222484,
            "range": "321.140 to 326.338",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 1060.5869586739825,
            "range": "1047.937 to 1068.710",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 271.4283257989495,
            "range": "269.401 to 273.624",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 1068.156426050658,
            "range": "1058.527 to 1073.451",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 269.9460276157886,
            "range": "269.313 to 273.964",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 2695.9220166512487,
            "range": "2633.610 to 2717.313",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 4030.6899085822365,
            "range": "4011.254 to 4066.957",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 2379.3990086156027,
            "range": "2335.806 to 2380.678",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 3711.6207981664725,
            "range": "3693.871 to 3773.599",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 2698.0518244456957,
            "range": "2662.056 to 2723.984",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 4055.282556435063,
            "range": "3922.017 to 4080.848",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 2678.0982460672867,
            "range": "2646.033 to 2726.986",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 4050.3061141827166,
            "range": "4004.796 to 4123.147",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 3758.3032807127524,
            "range": "3727.886 to 3802.949",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 5256.354366664937,
            "range": "5197.488 to 5300.426",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 3488.9020273135975,
            "range": "3435.320 to 3526.304",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 5058.866690366157,
            "range": "4975.049 to 5104.613",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 3778.5573067477917,
            "range": "3750.892 to 3813.791",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 5262.7969989337635,
            "range": "5221.121 to 5477.285",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 3784.899469679502,
            "range": "3730.149 to 3827.590",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 5289.329545454545,
            "range": "5178.165 to 5339.221",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 2689.2387106258434,
            "range": "2684.075 to 2744.781",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 4449.0641407785215,
            "range": "4393.404 to 4669.743",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 2393.210620354488,
            "range": "2351.771 to 2446.577",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 3696.0483864894377,
            "range": "3672.745 to 3869.841",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 2722.43905948829,
            "range": "2691.401 to 2757.141",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 4445.723405165042,
            "range": "4410.281 to 4454.446",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 2707.3736354110015,
            "range": "2677.509 to 2729.093",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 4437.18983665269,
            "range": "4377.218 to 4456.961",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 2827.5078930074524,
            "range": "2773.782 to 2877.557",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 4257.246771757398,
            "range": "4227.472 to 4315.610",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 2380.301091531544,
            "range": "2327.812 to 2429.945",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 3807.882133879527,
            "range": "3750.165 to 3823.649",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 2846.449588853024,
            "range": "2787.846 to 2885.375",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 4238.535483601246,
            "range": "4221.349 to 4249.099",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 2836.3681250181207,
            "range": "2796.258 to 2890.418",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 4245.757294985746,
            "range": "4222.540 to 4275.604",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 3973.212075878164,
            "range": "3944.730 to 4032.373",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 307.2558168268347,
            "range": "305.307 to 323.004",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 4011.9580978250015,
            "range": "3970.611 to 4025.151",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 391.9397836277719,
            "range": "389.777 to 395.301",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 3993.8828660195672,
            "range": "3969.929 to 4013.836",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 309.9073464279422,
            "range": "307.685 to 312.187",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 3964.3928948651283,
            "range": "3897.914 to 4047.965",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 310.27810592695926,
            "range": "307.289 to 311.874",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 10400.59126299838,
            "range": "10301.367 to 10635.725",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 18125.4763,
            "range": "17937.769 to 18696.021",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 9338.99269252389,
            "range": "9216.312 to 9478.308",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 17145.6819,
            "range": "17000.957 to 17418.997",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 10424.05796582421,
            "range": "10336.456 to 10469.759",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 17938.14,
            "range": "17917.030 to 18115.343",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 10426.540245494907,
            "range": "10342.657 to 10547.386",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 18207.2307,
            "range": "18023.408 to 18307.821",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 14663.917711252028,
            "range": "14451.680 to 14933.024",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 23448.214533700466,
            "range": "23274.920 to 23952.884",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 13649.420842785454,
            "range": "13397.789 to 13791.395",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 22514.396286958516,
            "range": "22255.265 to 22950.135",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 14664.025454277937,
            "range": "14546.913 to 14859.091",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 23425.78049881503,
            "range": "23034.761 to 23591.624",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 14814.965573286052,
            "range": "14622.074 to 14973.197",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 23726.16024295969,
            "range": "23453.612 to 23898.681",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 10511.827511591962,
            "range": "10290.753 to 10642.554",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 19106.9959,
            "range": "18963.521 to 19404.546",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 9235.135302197803,
            "range": "8789.551 to 9377.087",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 17045.8186,
            "range": "16923.425 to 17148.069",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 10527.260234072975,
            "range": "10473.796 to 11220.980",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 19165.956074766356,
            "range": "18951.895 to 19817.887",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 10388.464365083466,
            "range": "10245.751 to 10562.663",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 19117.2871,
            "range": "18979.217 to 19195.370",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 10610.397709279003,
            "range": "10557.186 to 10703.861",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 18586.8391,
            "range": "18340.094 to 18628.939",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 9318.87457611153,
            "range": "9194.384 to 9455.597",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 17243.5065,
            "range": "17023.138 to 17325.817",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 10637.687001003967,
            "range": "10462.503 to 10684.372",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 18518.1923,
            "range": "18254.635 to 18699.262",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 10622.003309374839,
            "range": "10528.050 to 10748.696",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 18532.616,
            "range": "18516.736 to 18860.020",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 30403.042302798982,
            "range": "30040.857 to 30670.380",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 328.02801021958976,
            "range": "327.409 to 330.987",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 30561.54517935523,
            "range": "30272.690 to 30791.785",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 427.1171170215475,
            "range": "426.302 to 430.814",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 30470.878617363345,
            "range": "30346.099 to 31023.713",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 330.2530586504099,
            "range": "328.747 to 331.210",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 30330.037935323384,
            "range": "30036.588 to 30497.919",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 330.90172503834424,
            "range": "329.917 to 333.881",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 83480.7802631579,
            "range": "82951.601 to 84747.501",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 110877.74679860302,
            "range": "110041.664 to 111656.977",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 73941.08285714286,
            "range": "73688.768 to 75081.502",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 102677.0925925926,
            "range": "101708.990 to 103829.735",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 83575.52598491199,
            "range": "83095.758 to 84253.259",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 110767.01631963984,
            "range": "109484.719 to 111455.674",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 83412.90385429903,
            "range": "81492.803 to 84746.520",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 110271.70708748615,
            "range": "109521.771 to 111542.878",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 117734.07138744963,
            "range": "116624.892 to 119589.146",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 152738.21655065738,
            "range": "151956.985 to 154862.244",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 109061.65200868621,
            "range": "108276.745 to 110834.379",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 143757.15396341463,
            "range": "143331.466 to 144828.050",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 118978.3383084577,
            "range": "116301.607 to 119673.056",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 151741.5169616519,
            "range": "150745.093 to 152635.878",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 117786.09096349492,
            "range": "117176.478 to 119182.034",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 152167.5700729927,
            "range": "151378.250 to 153594.417",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 83721.20783795684,
            "range": "82436.631 to 85382.219",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 119228.60357142857,
            "range": "118224.651 to 120830.311",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 74622.97347010966,
            "range": "73089.147 to 75552.359",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 102290.06608606558,
            "range": "101286.837 to 102667.492",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 82927.80041152264,
            "range": "81541.343 to 84261.240",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 119848.77771329076,
            "range": "119424.034 to 120489.207",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 84019.35523695739,
            "range": "82442.256 to 85659.896",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 118924.74671240708,
            "range": "118166.812 to 120061.234",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 83621.84908789386,
            "range": "81968.444 to 84373.395",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 113132.82328106152,
            "range": "111834.732 to 114532.594",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 74906.0639555092,
            "range": "74001.242 to 75131.243",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 102894.41498993964,
            "range": "102300.210 to 104053.934",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 83211.509255079,
            "range": "82909.238 to 84629.988",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 113763.0225433526,
            "range": "113443.683 to 114049.024",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 83765.519524618,
            "range": "82866.930 to 86031.808",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 113463.96224256293,
            "range": "113185.743 to 114014.895",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 135680.205,
            "range": "133451 to 148833",
            "unit": "ns/request",
            "extra": "p95 latency 169.1 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 72036.14,
            "range": "70412 to 90271",
            "unit": "ns/request",
            "extra": "p95 latency 95.5 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 103372.09562499999,
            "range": "102692 to 104773",
            "unit": "ns/request",
            "extra": "p95 latency 1823.3 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed1b5538a38dc678acd108eee8d5562b1baf24f1",
          "message": "Merge pull request #145 from Jotrorox/dependabot/npm_and_yarn/docs/npm_and_yarn-b7408c6a29\n\nbuild(deps): bump astro from 7.3.3 to 7.4.7 in /docs in the npm_and_yarn group across 1 directory",
          "timestamp": "2026-11-15T11:28:29Z",
          "url": "https://github.com/Jotrorox/dodo/commit/ed1b5538a38dc678acd108eee8d5562b1baf24f1"
        },
        "date": 1797504845070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 106.02296409691311,
            "range": "103.587 to 107.371",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 230.4606773632101,
            "range": "222.350 to 237.080",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 187.840627,
            "range": "183.893 to 190.467",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 1973.6190251942548,
            "range": "1919.155 to 2027.204",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 949.5559223011767,
            "range": "932.699 to 959.281",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 15022.511854424645,
            "range": "14607.730 to 15378.050",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 58281.19428066038,
            "range": "57395.515 to 58814.965",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 5634.795205298014,
            "range": "5199.312 to 6522.991",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 872.4915501872919,
            "range": "866.470 to 880.008",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 322971.56,
            "range": "315475.949 to 329194.005",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 6314.377943673705,
            "range": "6267.487 to 6360.498",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 5288174.216216216,
            "range": "5223356.243 to 5357637.027",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 30249.627677100496,
            "range": "29571.179 to 30567.416",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 182.936764,
            "range": "182.277 to 190.590",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 109.6057307240675,
            "range": "104.736 to 112.621",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.4809112978478676,
            "range": "1.468 to 1.490",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 97.75694081645143,
            "range": "97.619 to 99.327",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 208.7183942709979,
            "range": "205.379 to 210.277",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 72.91829691586646,
            "range": "70.751 to 74.199",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.44948767,
            "range": "1.414 to 1.474",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 61.54763346080366,
            "range": "60.832 to 61.890",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 442.0683809463654,
            "range": "430.960 to 460.069",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 847.0936720558225,
            "range": "838.634 to 1001.070",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 568.9445825659039,
            "range": "555.900 to 582.124",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1271.4746757136904,
            "range": "1251.718 to 1316.238",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 73.38624481201737,
            "range": "72.350 to 75.100",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 180.151656,
            "range": "176.325 to 188.667",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 254.76889567804636,
            "range": "252.164 to 261.945",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 722.7327834126464,
            "range": "698.919 to 728.863",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 850.2685827374529,
            "range": "819.738 to 874.806",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 3184.77074967591,
            "range": "3069.005 to 3304.430",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 331.0550004630332,
            "range": "322.554 to 362.442",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 655.6967445779185,
            "range": "632.860 to 666.928",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 1850.9541438481197,
            "range": "1797.740 to 1884.768",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1329.092290418167,
            "range": "1257.868 to 1433.558",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 2905.6264156305506,
            "range": "2865.884 to 3426.849",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 21027.978758169935,
            "range": "20810.310 to 21663.949",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 28.338484628654125,
            "range": "27.980 to 29.265",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 21.394399869027673,
            "range": "20.939 to 22.619",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 101.72209393719943,
            "range": "96.074 to 103.566",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 19.980579293783155,
            "range": "19.552 to 20.357",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 453.2375819786366,
            "range": "440.042 to 495.600",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 45.803176649923074,
            "range": "44.902 to 48.587",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 45.85288914063382,
            "range": "44.691 to 46.204",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 561.7950566851035,
            "range": "539.302 to 574.213",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 70.02795388968865,
            "range": "67.819 to 71.262",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 41.58878246057791,
            "range": "40.874 to 47.785",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 1994.977449820496,
            "range": "1918.593 to 2071.384",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 82.30594183882658,
            "range": "80.307 to 90.779",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 79.60119228682744,
            "range": "78.392 to 80.613",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 15426.584927402628,
            "range": "15282.809 to 15638.929",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2224.2427167808573,
            "range": "2204.990 to 2600.967",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 136.6874529629322,
            "range": "134.979 to 138.364",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 35.040234589738084,
            "range": "34.846 to 35.801",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 3.20455053026296,
            "range": "3.125 to 3.231",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 52.655864711255454,
            "range": "49.537 to 55.200",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 24.43447996342727,
            "range": "24.179 to 25.764",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 105.02996979989639,
            "range": "100.436 to 110.255",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 87.99399601580893,
            "range": "85.192 to 91.738",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 112.28531716849002,
            "range": "107.949 to 117.262",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 100.21712729731784,
            "range": "98.255 to 105.060",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 107.2522129059735,
            "range": "101.288 to 112.647",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 90.40279200242269,
            "range": "86.194 to 91.324",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 106.84562891792643,
            "range": "103.515 to 109.220",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 90.83193657634676,
            "range": "89.944 to 92.989",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 268.68490076332165,
            "range": "266.117 to 299.526",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 428.48919756026817,
            "range": "416.841 to 457.233",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 206.17866750728842,
            "range": "197.483 to 208.840",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 374.6813591115144,
            "range": "369.254 to 396.622",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 262.26663897188575,
            "range": "260.999 to 270.561",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 425.1304730647536,
            "range": "417.201 to 427.608",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 268.88657989161834,
            "range": "258.523 to 273.263",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 424.5147026505276,
            "range": "420.423 to 490.531",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 370.69836638392314,
            "range": "362.465 to 445.794",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 673.8734045315631,
            "range": "662.745 to 773.851",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 315.1725376019366,
            "range": "310.716 to 322.335",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 630.2319322172215,
            "range": "611.114 to 675.755",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 372.45526262955576,
            "range": "365.475 to 374.479",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 675.615524142892,
            "range": "670.154 to 693.538",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 372.673515384087,
            "range": "369.627 to 376.619",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 675.8737582060071,
            "range": "665.357 to 693.216",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 290.6570667397773,
            "range": "287.586 to 315.795",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 551.4625586631582,
            "range": "541.285 to 556.466",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 221.63161059329047,
            "range": "211.594 to 229.102",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 400.25294211404486,
            "range": "393.964 to 408.071",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 285.18497982443006,
            "range": "279.449 to 289.988",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 541.2166473849318,
            "range": "535.388 to 551.719",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 282.6029081291589,
            "range": "276.942 to 289.577",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 541.8725708266645,
            "range": "534.940 to 550.256",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 370.70125510438913,
            "range": "358.927 to 380.940",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 604.8779294884858,
            "range": "588.869 to 650.227",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 208.29011286813375,
            "range": "203.206 to 212.613",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 391.3338897438933,
            "range": "386.810 to 393.935",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 366.10472722330144,
            "range": "353.036 to 408.986",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 586.0127746760833,
            "range": "582.836 to 599.809",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 362.5183817673718,
            "range": "347.837 to 374.554",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 586.0007284725644,
            "range": "574.643 to 608.333",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 570.7750643680897,
            "range": "552.721 to 579.672",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 195.763263,
            "range": "192.933 to 202.974",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 580.9577108770193,
            "range": "577.905 to 586.605",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 246.5896720473838,
            "range": "241.898 to 277.753",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 576.7684800913372,
            "range": "567.988 to 590.218",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 199.552992,
            "range": "197.774 to 204.540",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 590.3998951530849,
            "range": "573.279 to 670.424",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 204.86374385862922,
            "range": "203.749 to 207.902",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1464.8471301424195,
            "range": "1449.918 to 1489.176",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2353.5615024964645,
            "range": "2331.585 to 2367.025",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1276.6959274481167,
            "range": "1263.045 to 1289.870",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 2129.712330815823,
            "range": "2113.349 to 2162.948",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1450.5869810777488,
            "range": "1436.653 to 1474.761",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2322.3207201603427,
            "range": "2309.196 to 2367.711",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1448.714026753792,
            "range": "1439.302 to 1506.527",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2390.5090591599474,
            "range": "2333.987 to 2466.181",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 2146.873556612153,
            "range": "2116.911 to 2207.119",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 3180.32457408688,
            "range": "3164.607 to 3776.488",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1876.4437088580255,
            "range": "1859.809 to 1906.877",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 3014.6323073001786,
            "range": "2990.591 to 3104.326",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 2158.8869349661536,
            "range": "2151.900 to 2358.950",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 3227.1495985839815,
            "range": "3207.718 to 3270.532",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 2143.649198507273,
            "range": "2123.853 to 2177.175",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 3189.909909626719,
            "range": "3168.854 to 3239.894",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1434.7566210740315,
            "range": "1403.034 to 1476.964",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2587.6360785107245,
            "range": "2514.370 to 2736.056",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1266.8343512587517,
            "range": "1252.956 to 1296.468",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 2144.2099964313907,
            "range": "2112.916 to 2193.643",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1488.6598614709617,
            "range": "1477.664 to 1510.318",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2661.4217504881526,
            "range": "2626.766 to 2717.847",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1495.1079556211898,
            "range": "1453.282 to 1504.124",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2658.7461133586803,
            "range": "2624.274 to 2695.416",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1617.2620042424633,
            "range": "1593.243 to 1642.945",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2553.2494539761897,
            "range": "2487.285 to 2635.207",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1247.9285104952148,
            "range": "1238.211 to 1293.890",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2172.7748306626627,
            "range": "2162.070 to 2201.369",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1590.9265494410938,
            "range": "1530.190 to 1622.964",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2500.1325736135746,
            "range": "2480.808 to 2521.884",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1632.7135717568278,
            "range": "1574.594 to 1813.925",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2540.9507114385497,
            "range": "2529.128 to 2883.571",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 2136.3095961450717,
            "range": "2119.796 to 2151.147",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 242.5377806555006,
            "range": "239.552 to 243.789",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 2183.203761561543,
            "range": "2084.770 to 2220.464",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 319.36097920203406,
            "range": "312.515 to 321.088",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 2151.1852439379713,
            "range": "2117.699 to 2183.819",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 244.26483374153668,
            "range": "237.226 to 250.180",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 2069.763329190453,
            "range": "2029.482 to 2127.001",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 239.69556653663182,
            "range": "237.954 to 241.901",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5432.0196809261615,
            "range": "5320.711 to 6535.762",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 10349.30219266341,
            "range": "10002.884 to 10471.837",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4887.08400933972,
            "range": "4800.806 to 4978.065",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9846.272254421163,
            "range": "9808.232 to 11068.259",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5466.56421862623,
            "range": "5342.740 to 5706.731",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 10517.9961928934,
            "range": "10255.665 to 10661.981",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5521.75200131144,
            "range": "5352.867 to 5607.930",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 10376.57450392126,
            "range": "10238.786 to 10407.718",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 8008.660407195098,
            "range": "7788.817 to 8317.165",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 13753.45022907122,
            "range": "13345.240 to 14303.348",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 7122.91826773289,
            "range": "6895.112 to 8307.291",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 13052.557184750733,
            "range": "12812.769 to 15167.006",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 7975.988958990536,
            "range": "7936.543 to 8352.848",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 13679.052016241949,
            "range": "13618.411 to 14377.462",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 7721.597449480087,
            "range": "7599.667 to 7901.423",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 13615.463659668814,
            "range": "13228.070 to 13657.510",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5586.90445026178,
            "range": "5481.038 to 5719.732",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 11349.295789710683,
            "range": "11207.320 to 11470.782",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4761.661642638707,
            "range": "4546.237 to 5587.804",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9592.158302852962,
            "range": "9430.458 to 10211.853",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5588.07349009014,
            "range": "5535.174 to 6122.848",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 11403.609976600723,
            "range": "11172.952 to 12087.254",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5560.838846457014,
            "range": "5461.279 to 6416.032",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 11200.724914070295,
            "range": "10744.196 to 11343.158",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5638.846700307276,
            "range": "5575.741 to 5869.021",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 10726.411311339063,
            "range": "10491.114 to 12331.162",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4905.4746209470495,
            "range": "4653.999 to 4974.468",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9835.950662739322,
            "range": "9732.079 to 9898.352",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5759.183330399577,
            "range": "5603.334 to 5914.566",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 10845.938808195726,
            "range": "10678.613 to 11155.164",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5676.735805000285,
            "range": "5505.414 to 5749.571",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 10865.361713845137,
            "range": "10743.049 to 13064.491",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 15941.78444058703,
            "range": "15237.862 to 16264.760",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 239.33519692189375,
            "range": "235.590 to 247.886",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 15458.0449,
            "range": "15002.737 to 16138.352",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 310.85009266904626,
            "range": "302.502 to 356.384",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 15771.362585684681,
            "range": "15276.596 to 16353.735",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 239.3601419205477,
            "range": "229.677 to 244.019",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 15823.427,
            "range": "14994.622 to 18974.357",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 238.10961806864373,
            "range": "228.052 to 244.072",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 42589.69410726109,
            "range": "40933.030 to 53197.228",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 58950.10485492674,
            "range": "55721.767 to 60871.466",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 37549.21168422999,
            "range": "36865.718 to 51798.506",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 52684.04972677596,
            "range": "51224.534 to 54205.185",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 43308.26839145107,
            "range": "40629.070 to 49604.746",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 57218.18831942789,
            "range": "56006.622 to 58097.602",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 41522.023057748236,
            "range": "40860.561 to 51978.731",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 56923.239965347966,
            "range": "55366.032 to 61789.101",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 63388.23791588198,
            "range": "62016.676 to 64357.552",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 85444.53366792137,
            "range": "84292.565 to 94549.417",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 58367.99607132064,
            "range": "57167.775 to 58954.120",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 80859.37426210154,
            "range": "79806.076 to 128879.118",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 62934.54010369015,
            "range": "61647.749 to 63838.253",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 83787.99786689419,
            "range": "83263.945 to 89031.928",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 63846.198042414355,
            "range": "63039.165 to 65656.080",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 84461.27032967033,
            "range": "83690.398 to 84848.163",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 44326.79274292743,
            "range": "42388.080 to 44716.406",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 64962.10274828233,
            "range": "63686.887 to 66545.250",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 39646.973808501505,
            "range": "38306.149 to 39806.300",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 54835.51239224138,
            "range": "53943.598 to 56493.709",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 44906.65707273538,
            "range": "43095.427 to 45561.813",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 65928.38696075251,
            "range": "65414.590 to 66681.729",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 44560.97411713095,
            "range": "42860.173 to 47518.642",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 66346.7929243752,
            "range": "65296.206 to 72254.397",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 44558.10766758494,
            "range": "43528.886 to 45364.694",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 62094.63822525597,
            "range": "61748.004 to 71882.645",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 38899.06060606061,
            "range": "37889.858 to 39955.596",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 54616.235600658256,
            "range": "53288.258 to 56171.368",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 43728.165711767295,
            "range": "42951.675 to 50992.839",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 61366.067733638185,
            "range": "60149.776 to 63802.807",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 44356.02720491443,
            "range": "43669.659 to 51976.641",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 62255.58075601375,
            "range": "61552.066 to 64178.388",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 92024.405,
            "range": "90448 to 94038",
            "unit": "ns/request",
            "extra": "p95 latency 112.6 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 51629.005000000005,
            "range": "50894 to 58112",
            "unit": "ns/request",
            "extra": "p95 latency 63.1 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 67595.88875,
            "range": "66395 to 68393",
            "unit": "ns/request",
            "extra": "p95 latency 1185.6 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed1b5538a38dc678acd108eee8d5562b1baf24f1",
          "message": "Merge pull request #145 from Jotrorox/dependabot/npm_and_yarn/docs/npm_and_yarn-b7408c6a29\n\nbuild(deps): bump astro from 7.3.3 to 7.4.7 in /docs in the npm_and_yarn group across 1 directory",
          "timestamp": "2026-11-15T11:28:29Z",
          "url": "https://github.com/Jotrorox/dodo/commit/ed1b5538a38dc678acd108eee8d5562b1baf24f1"
        },
        "date": 1797589441468,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 104.78245066564281,
            "range": "100.572 to 106.520",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 234.39536267446474,
            "range": "227.890 to 245.448",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 209.77106745267287,
            "range": "205.857 to 211.553",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 2000.974353358157,
            "range": "1965.258 to 2205.066",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 931.3291925755576,
            "range": "925.866 to 1103.104",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 14820.277165002235,
            "range": "14779.745 to 16443.933",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 58256.17688062736,
            "range": "57726.677 to 59742.131",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 5460.834445621975,
            "range": "5362.552 to 5544.521",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 866.5929872282168,
            "range": "862.296 to 876.247",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 338161.9556962025,
            "range": "317712.312 to 344241.815",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 6312.597391387743,
            "range": "6266.060 to 6334.065",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 5299576.447368421,
            "range": "5146594.237 to 5654190.421",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 29399.752916851277,
            "range": "29062.538 to 34268.589",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 187.206035,
            "range": "185.836 to 195.613",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 109.0562051790457,
            "range": "107.483 to 110.004",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.4634443832037072,
            "range": "1.442 to 1.527",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 98.83261041632149,
            "range": "97.708 to 100.236",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 203.03703388352602,
            "range": "201.864 to 203.904",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 72.68281760811237,
            "range": "71.097 to 73.780",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.442686098474711,
            "range": "1.437 to 1.464",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 62.14758254920933,
            "range": "61.484 to 62.563",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 439.7513937791764,
            "range": "433.234 to 455.999",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 865.4475150562512,
            "range": "844.388 to 897.250",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 560.170504073074,
            "range": "555.827 to 625.315",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1283.0288807057043,
            "range": "1264.217 to 1299.596",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 73.76494772027974,
            "range": "73.001 to 74.188",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 188.36736,
            "range": "182.576 to 209.597",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 262.31117241687735,
            "range": "256.893 to 268.513",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 726.1265879021452,
            "range": "703.741 to 746.445",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 1081.2430304171262,
            "range": "1056.811 to 1258.830",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 3227.9588858363372,
            "range": "3173.256 to 3323.720",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 348.0564011196019,
            "range": "347.202 to 368.153",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 682.1799367011139,
            "range": "679.069 to 706.200",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 1887.511226384396,
            "range": "1855.281 to 2018.391",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1299.8828911004316,
            "range": "1283.538 to 1315.273",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 2970.977597944386,
            "range": "2926.088 to 3099.950",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 21269.282965890183,
            "range": "20978.084 to 21416.732",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 28.55730179449645,
            "range": "28.319 to 29.715",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 21.624221004241654,
            "range": "21.410 to 21.910",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 106.97800748041952,
            "range": "104.254 to 126.485",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 20.294252752074733,
            "range": "19.787 to 22.915",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 458.81412366331716,
            "range": "451.485 to 502.378",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 53.77028835693607,
            "range": "52.720 to 54.473",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 36.29885211404091,
            "range": "35.979 to 39.995",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 546.8838733143081,
            "range": "541.320 to 552.410",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 68.6135012585465,
            "range": "67.966 to 68.743",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 41.80613226804137,
            "range": "41.551 to 44.522",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 2025.5498235106459,
            "range": "2008.497 to 2170.198",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 84.20183786402309,
            "range": "80.766 to 86.318",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 107.0115299659147,
            "range": "103.143 to 108.859",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 15878.434030726472,
            "range": "15725.364 to 16222.502",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2260.0734757569294,
            "range": "2251.678 to 2831.540",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 138.9850423494746,
            "range": "137.700 to 140.521",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 35.945015375525024,
            "range": "35.694 to 38.482",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 3.268708215670021,
            "range": "3.242 to 3.290",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 51.99295459172239,
            "range": "51.239 to 52.995",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 25.61037478820248,
            "range": "25.409 to 25.783",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 108.00546568942512,
            "range": "105.544 to 122.484",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 90.55298773824528,
            "range": "89.691 to 94.248",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 117.00437624462488,
            "range": "113.658 to 120.268",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 104.55165158411977,
            "range": "103.316 to 105.737",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 106.81700399707942,
            "range": "106.106 to 111.001",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 91.0555046990353,
            "range": "90.806 to 93.651",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 109.04260099433718,
            "range": "106.520 to 113.295",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 92.67950333247384,
            "range": "90.119 to 99.694",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 265.2754367276819,
            "range": "258.216 to 266.526",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 431.0726336029427,
            "range": "418.909 to 444.861",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 214.39818219098277,
            "range": "210.430 to 227.386",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 387.6653593387743,
            "range": "384.511 to 396.750",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 266.3892958124195,
            "range": "258.941 to 270.073",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 426.2128217602831,
            "range": "422.857 to 429.728",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 268.8886745323409,
            "range": "260.319 to 272.370",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 432.15831827921755,
            "range": "427.061 to 447.054",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 360.257895889113,
            "range": "353.180 to 366.510",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 664.6262586844642,
            "range": "659.852 to 674.903",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 304.4086375628365,
            "range": "302.037 to 343.800",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 603.5516135455116,
            "range": "597.357 to 610.318",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 367.1581961246969,
            "range": "357.955 to 385.708",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 666.0987302504625,
            "range": "656.193 to 797.413",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 365.49182595414896,
            "range": "357.471 to 368.483",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 659.2045087111837,
            "range": "654.437 to 660.981",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 277.2877290300666,
            "range": "273.305 to 281.322",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 525.5841334342589,
            "range": "518.738 to 543.609",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 208.38479977223537,
            "range": "206.924 to 208.747",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 381.13362997613547,
            "range": "378.542 to 390.491",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 280.9024529887806,
            "range": "270.705 to 285.129",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 530.5974060631938,
            "range": "525.152 to 533.990",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 279.68521476158713,
            "range": "275.624 to 287.191",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 530.844144950529,
            "range": "523.986 to 537.257",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 364.58937764488303,
            "range": "355.667 to 378.997",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 595.3175655492358,
            "range": "588.419 to 601.203",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 206.85993304537618,
            "range": "204.198 to 209.607",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 391.9686039379904,
            "range": "386.029 to 393.317",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 360.2896769507801,
            "range": "357.591 to 375.939",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 592.4684765072241,
            "range": "572.662 to 602.886",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 367.91139762516343,
            "range": "359.459 to 374.341",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 581.8979781499762,
            "range": "573.525 to 605.379",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 574.1947208277531,
            "range": "557.566 to 590.730",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 199.10378,
            "range": "194.533 to 202.434",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 579.2204646835853,
            "range": "573.782 to 592.296",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 245.02936058373882,
            "range": "241.915 to 250.091",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 571.1522221002963,
            "range": "568.451 to 581.553",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 198.88685568228283,
            "range": "196.548 to 202.619",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 579.072934820495,
            "range": "570.538 to 584.887",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 202.98983049813788,
            "range": "197.592 to 203.432",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1449.356405970413,
            "range": "1432.905 to 1469.576",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2331.0820321246333,
            "range": "2285.421 to 2351.433",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1251.4503530613204,
            "range": "1243.166 to 1265.301",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 2122.1065537893264,
            "range": "2113.902 to 2141.468",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1445.0319788254183,
            "range": "1428.372 to 1486.332",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2330.881960788999,
            "range": "2315.153 to 2374.326",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1454.9222474208466,
            "range": "1441.483 to 1462.509",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2346.468148701663,
            "range": "2318.505 to 2360.036",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 2138.546533697925,
            "range": "2121.798 to 2207.456",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 3191.5777063925475,
            "range": "3072.406 to 3339.522",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1915.9957399362568,
            "range": "1871.540 to 1928.551",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 3047.645647037713,
            "range": "2998.379 to 3117.974",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 2107.482675303846,
            "range": "2100.391 to 2175.013",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 3142.0626911828967,
            "range": "3093.458 to 3155.579",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 2121.9000550975643,
            "range": "2095.885 to 2135.742",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 3129.200396206402,
            "range": "3085.246 to 3152.676",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1459.0011447005568,
            "range": "1427.179 to 1502.281",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2630.241813702114,
            "range": "2587.369 to 2659.406",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1248.0833525772696,
            "range": "1232.681 to 1259.205",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 2101.1400867756815,
            "range": "2094.913 to 2113.385",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1460.9942144186748,
            "range": "1448.900 to 1501.332",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2642.2835611120777,
            "range": "2610.788 to 2683.926",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1454.275462132089,
            "range": "1436.548 to 1473.202",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2621.2686263058854,
            "range": "2603.259 to 2669.321",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1549.8412458186842,
            "range": "1532.701 to 1567.684",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2450.7944415889565,
            "range": "2445.058 to 2465.664",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1238.2605261573656,
            "range": "1225.806 to 1246.824",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2137.031485729528,
            "range": "2125.613 to 2168.598",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1545.7574725747636,
            "range": "1513.756 to 1549.622",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2431.9145541417042,
            "range": "2408.234 to 2477.805",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1551.0301112167374,
            "range": "1515.622 to 1558.199",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2443.7214470602735,
            "range": "2406.010 to 2512.053",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 2084.220688496003,
            "range": "2072.254 to 2128.061",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 237.91144253525133,
            "range": "233.344 to 239.049",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 2086.399309345873,
            "range": "2009.081 to 2099.224",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 308.80642734673074,
            "range": "305.228 to 311.257",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 2130.4053892529487,
            "range": "2086.718 to 2170.891",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 239.67485310716395,
            "range": "233.996 to 241.439",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 2073.7692679764123,
            "range": "2045.920 to 2141.419",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 238.09707652540285,
            "range": "235.682 to 240.811",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5444.729166094244,
            "range": "5399.327 to 5487.744",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 10273.856285582397,
            "range": "10231.500 to 10348.075",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4776.839790625971,
            "range": "4720.195 to 4792.445",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9533.84050719005,
            "range": "9289.464 to 9801.102",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5472.395421890792,
            "range": "5259.639 to 5524.346",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 10220.710524960074,
            "range": "10048.273 to 10501.428",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5539.7237077146365,
            "range": "5262.359 to 11975.938",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 10473.243011096883,
            "range": "10172.435 to 12745.636",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 8168.917993501219,
            "range": "8017.067 to 8521.501",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 14313.899765128488,
            "range": "13924.362 to 14511.451",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 7448.019010895395,
            "range": "7326.684 to 7482.365",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 13625.819507430406,
            "range": "13291.073 to 13944.839",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 8214.607674905024,
            "range": "8140.427 to 8316.207",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 14213.776662389615,
            "range": "14005.147 to 14409.152",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 8358.667431662638,
            "range": "8129.574 to 8490.918",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 14386.508295948159,
            "range": "13971.658 to 15142.816",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5501.098105548038,
            "range": "5449.526 to 5631.798",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 11257.03366984054,
            "range": "11109.888 to 11466.347",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4822.394478183459,
            "range": "4813.203 to 5116.400",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9861.96676485027,
            "range": "9772.359 to 10001.742",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5540.983166515014,
            "range": "5349.136 to 5634.317",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 11285.168235099884,
            "range": "11169.979 to 11333.270",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5536.836870962488,
            "range": "5492.688 to 6249.191",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 11247.008322624075,
            "range": "11231.012 to 11424.229",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5658.779604065747,
            "range": "5534.684 to 6516.635",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 10765.29833635491,
            "range": "10595.360 to 11188.835",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4776.624658131036,
            "range": "4761.635 to 4912.268",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9862.068957456755,
            "range": "9760.212 to 9894.751",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5640.735811418296,
            "range": "5383.973 to 6137.577",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 10637.781762565266,
            "range": "10522.853 to 11912.404",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5716.78377269744,
            "range": "5639.799 to 5769.082",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 10899.421370327227,
            "range": "10751.360 to 10983.531",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 15956.9688,
            "range": "15638.459 to 16043.658",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 242.10313189853792,
            "range": "236.759 to 251.955",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 15839.789165214637,
            "range": "15814.514 to 16304.362",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 316.7726172132952,
            "range": "312.480 to 326.485",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 16227.927284075837,
            "range": "16022.928 to 16388.263",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 245.38056672371346,
            "range": "241.382 to 251.099",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 15732.2246,
            "range": "15489.929 to 15952.163",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 241.70328410471433,
            "range": "240.426 to 243.687",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 45283.59968637993,
            "range": "43903.599 to 45887.624",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 62802.096935769005,
            "range": "59290.508 to 68195.962",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 38995.98181458786,
            "range": "38560.361 to 39850.871",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 55777.86933190234,
            "range": "54841.177 to 57106.172",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 43642.52572956115,
            "range": "42819.867 to 46686.138",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 59033.91940108315,
            "range": "58336.061 to 60693.248",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 43328.223890063426,
            "range": "42944.093 to 44825.205",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 59465.95934230194,
            "range": "58656.153 to 60307.305",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 62585.354072738206,
            "range": "61357.488 to 72471.221",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 83515.10389072848,
            "range": "83071.240 to 91619.177",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 57651.835842501445,
            "range": "55006.693 to 60421.777",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 78986.81719219219,
            "range": "77355.333 to 80532.715",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 63036.59104938272,
            "range": "62023.462 to 63609.081",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 84418.96474634566,
            "range": "82253.565 to 86406.628",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 62462.195479146765,
            "range": "61430.642 to 64319.515",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 82196.92985457656,
            "range": "80846.057 to 84647.862",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 43808.107845303864,
            "range": "42458.106 to 46968.348",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 65298.90341090214,
            "range": "64785.472 to 70018.638",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 39004.50493920973,
            "range": "38349.298 to 40703.737",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 54682.69443712101,
            "range": "54252.520 to 56084.669",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 43832.772246001354,
            "range": "42390.585 to 45319.841",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 65223.44777112442,
            "range": "64822.761 to 66736.871",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 43684.88059384942,
            "range": "43326.266 to 48634.091",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 65092.25316034597,
            "range": "64741.565 to 72229.587",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 44411.05250899852,
            "range": "42490.222 to 45060.882",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 61414.1347342398,
            "range": "61048.361 to 62300.365",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 38919.312058057316,
            "range": "38109.544 to 39564.913",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 54183.16570831155,
            "range": "52070.081 to 55005.528",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 44705.478107032286,
            "range": "43581.948 to 45603.130",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 61540.90223036969,
            "range": "61172.676 to 66668.779",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 43916.46935239333,
            "range": "43193.088 to 45073.228",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 60717.04723944494,
            "range": "58476.306 to 62657.074",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 90008.34,
            "range": "88899 to 106611",
            "unit": "ns/request",
            "extra": "p95 latency 118.6 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 54718.104999999996,
            "range": "51054 to 60864",
            "unit": "ns/request",
            "extra": "p95 latency 64.8 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 65893.715625,
            "range": "64900 to 66068",
            "unit": "ns/request",
            "extra": "p95 latency 1174.8 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed1b5538a38dc678acd108eee8d5562b1baf24f1",
          "message": "Merge pull request #145 from Jotrorox/dependabot/npm_and_yarn/docs/npm_and_yarn-b7408c6a29\n\nbuild(deps): bump astro from 7.3.3 to 7.4.7 in /docs in the npm_and_yarn group across 1 directory",
          "timestamp": "2026-11-15T11:28:29Z",
          "url": "https://github.com/Jotrorox/dodo/commit/ed1b5538a38dc678acd108eee8d5562b1baf24f1"
        },
        "date": 1797674357566,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 102.36889751034225,
            "range": "100.116 to 103.449",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 233.83672898053916,
            "range": "230.889 to 237.238",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 207.0673522064083,
            "range": "205.640 to 216.536",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 1766.8665039462667,
            "range": "1755.916 to 1830.910",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 769.9384501878873,
            "range": "764.919 to 793.922",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 12268.876655268885,
            "range": "12227.140 to 12446.259",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 46919.7939566976,
            "range": "46432.879 to 49306.930",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 5752.967781172211,
            "range": "5659.120 to 5885.881",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 809.804426783959,
            "range": "805.130 to 813.767",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 361254.9401408451,
            "range": "348250.845 to 371204.489",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 5884.636312401744,
            "range": "5859.853 to 5969.040",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 5845908.909090909,
            "range": "5806425.333 to 6051835.758",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 27446.287601911725,
            "range": "27390.512 to 28389.189",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 172.768441,
            "range": "172.613 to 175.158",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 100.46820481527541,
            "range": "99.258 to 101.306",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.3719768336229377,
            "range": "1.355 to 1.405",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 90.33908953587283,
            "range": "90.177 to 90.514",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 187.715182,
            "range": "187.343 to 189.848",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 68.37241446870124,
            "range": "66.673 to 69.541",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.3801744320285154,
            "range": "1.362 to 1.388",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 57.270583568456736,
            "range": "57.251 to 57.634",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 405.4327146313449,
            "range": "397.669 to 410.658",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 790.0785567219949,
            "range": "788.266 to 807.185",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 524.3599825958224,
            "range": "519.034 to 531.090",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1193.2969023093228,
            "range": "1170.855 to 1214.788",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 68.11297164926556,
            "range": "67.600 to 68.535",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 170.685162,
            "range": "167.251 to 173.381",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 238.13652759488406,
            "range": "234.778 to 240.563",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 670.809030129201,
            "range": "657.917 to 688.429",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 984.8874873713377,
            "range": "983.722 to 1004.284",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 2975.53361075088,
            "range": "2938.813 to 2993.578",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 319.8863837700871,
            "range": "319.613 to 322.329",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 624.7579733329829,
            "range": "621.900 to 635.903",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 1730.088614787489,
            "range": "1717.238 to 1754.309",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1204.2712544407693,
            "range": "1203.621 to 1208.552",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 2754.6806949375227,
            "range": "2750.135 to 2777.061",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 19561.8431,
            "range": "19277.011 to 20546.743",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 26.429168586322746,
            "range": "26.205 to 26.504",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 20.202616917785605,
            "range": "20.100 to 20.504",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 95.92116374049385,
            "range": "94.000 to 97.491",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 19.053856401551677,
            "range": "18.941 to 19.224",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 427.512577525771,
            "range": "423.602 to 512.840",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 43.306034957876456,
            "range": "42.979 to 43.932",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 43.20314300058216,
            "range": "42.951 to 43.395",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 526.2556911685831,
            "range": "524.832 to 533.114",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 72.95977648512417,
            "range": "71.792 to 73.676",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 39.10974968030221,
            "range": "38.922 to 39.364",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 1909.8251222300134,
            "range": "1902.265 to 1918.124",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 77.85089490671922,
            "range": "77.639 to 81.631",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 99.78660894582728,
            "range": "98.802 to 101.091",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 14689.065931658879,
            "range": "14477.837 to 15050.143",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2100.017562815135,
            "range": "2098.694 to 2101.240",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 130.05959291172167,
            "range": "130.029 to 130.221",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 33.72658824743643,
            "range": "33.675 to 34.101",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 3.0531351176312653,
            "range": "3.034 to 3.079",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 48.27471421428794,
            "range": "48.163 to 50.130",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 23.83630808708182,
            "range": "23.709 to 24.111",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 100.91530205706947,
            "range": "99.102 to 103.380",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 84.26543127064666,
            "range": "83.867 to 85.732",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 109.48521274671467,
            "range": "105.847 to 114.464",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 98.89987604384767,
            "range": "96.787 to 100.439",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 100.48660855124137,
            "range": "99.148 to 103.743",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 85.08970148638736,
            "range": "84.135 to 86.057",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 100.74444360866335,
            "range": "100.161 to 104.714",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 85.25455807516235,
            "range": "84.757 to 87.257",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 248.37947891006326,
            "range": "246.231 to 250.310",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 398.0389666409163,
            "range": "387.728 to 403.934",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 195.835306,
            "range": "194.119 to 204.182",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 359.81346928205653,
            "range": "354.830 to 362.139",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 249.77562274445577,
            "range": "247.758 to 253.203",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 396.03048648691134,
            "range": "394.956 to 404.406",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 247.95028285439534,
            "range": "244.585 to 249.815",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 398.54971598377495,
            "range": "395.280 to 404.692",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 342.1151107163187,
            "range": "333.705 to 353.545",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 620.4345335873334,
            "range": "616.609 to 627.046",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 288.4434854302134,
            "range": "284.715 to 291.316",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 568.4791219003984,
            "range": "565.572 to 573.105",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 339.3341759509051,
            "range": "332.065 to 344.437",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 622.9818211855695,
            "range": "609.389 to 627.202",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 344.3888581232756,
            "range": "335.705 to 347.253",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 621.1835584567068,
            "range": "610.525 to 631.953",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 259.14759726853254,
            "range": "255.371 to 262.353",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 496.0941908175184,
            "range": "491.120 to 501.098",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 195.7277285033789,
            "range": "192.907 to 198.576",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 359.6939205598888,
            "range": "355.841 to 361.498",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 260.15713998757536,
            "range": "258.848 to 261.769",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 494.0138227496841,
            "range": "487.272 to 498.423",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 260.5506230013475,
            "range": "256.888 to 266.922",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 495.5257944645672,
            "range": "490.250 to 499.729",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 348.22002907716484,
            "range": "339.038 to 370.052",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 565.1638745288177,
            "range": "547.761 to 582.578",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 194.025594,
            "range": "191.429 to 198.753",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 368.59191597779284,
            "range": "362.004 to 376.522",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 332.0007502018772,
            "range": "329.628 to 342.275",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 561.9506144980354,
            "range": "540.056 to 587.845",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 345.67977666574154,
            "range": "329.247 to 351.368",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 546.5921080539931,
            "range": "535.017 to 570.119",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 534.3600171411557,
            "range": "529.041 to 545.237",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 184.227297,
            "range": "183.155 to 187.833",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 542.4747170779872,
            "range": "535.334 to 547.322",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 228.43415698911375,
            "range": "226.358 to 230.888",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 535.1550845204571,
            "range": "531.590 to 544.583",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 187.346515,
            "range": "184.158 to 188.582",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 539.3342543350359,
            "range": "531.768 to 548.919",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 185.820592,
            "range": "184.338 to 189.962",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1357.1327227367485,
            "range": "1346.340 to 1365.403",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2196.6451432518666,
            "range": "2172.305 to 2218.249",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1177.1440603542273,
            "range": "1163.963 to 1191.402",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 1987.1518656792541,
            "range": "1975.985 to 2014.643",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1349.098430173838,
            "range": "1345.168 to 1619.186",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2169.579485506064,
            "range": "2159.215 to 2205.794",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1356.0478323670566,
            "range": "1347.506 to 1364.552",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2181.0523622868564,
            "range": "2173.423 to 2327.526",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 1987.691417465867,
            "range": "1963.732 to 2065.598",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 2943.132644992549,
            "range": "2929.321 to 2967.403",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1730.2544751488767,
            "range": "1720.634 to 1743.210",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 2779.0149366875366,
            "range": "2766.620 to 2804.404",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 1980.5349366519815,
            "range": "1954.058 to 1987.401",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 2941.79903916145,
            "range": "2927.780 to 2956.370",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 1972.4226159560185,
            "range": "1959.199 to 2011.058",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 2944.528830337211,
            "range": "2917.241 to 2969.946",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1373.4011863466076,
            "range": "1361.634 to 1390.061",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2487.644380149695,
            "range": "2475.652 to 2519.258",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1179.266650220554,
            "range": "1170.872 to 1193.460",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 1980.8959287812409,
            "range": "1973.583 to 2002.927",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1374.331658875311,
            "range": "1347.019 to 1389.830",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2483.5187250794934,
            "range": "2460.849 to 2500.007",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1377.0927398985648,
            "range": "1368.254 to 1396.320",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2484.8252587164666,
            "range": "2474.182 to 2499.645",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1477.957611066251,
            "range": "1466.173 to 1488.123",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2329.141366332117,
            "range": "2304.961 to 2345.824",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1167.7124705550627,
            "range": "1160.816 to 1173.555",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2023.2355642244706,
            "range": "2016.672 to 2036.649",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1463.6096150226585,
            "range": "1447.259 to 1649.503",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2318.5804479228536,
            "range": "2287.834 to 2378.712",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1470.0802071855194,
            "range": "1458.992 to 1488.285",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2328.961649740544,
            "range": "2315.898 to 2347.783",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 1994.3906317476465,
            "range": "1966.571 to 2044.946",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 223.64756760391336,
            "range": "222.098 to 228.788",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 1988.9818072038722,
            "range": "1982.035 to 2024.962",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 293.1331289452563,
            "range": "290.828 to 297.417",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 1990.1922122185229,
            "range": "1966.740 to 2019.308",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 225.9467416432365,
            "range": "222.957 to 228.993",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 1972.0552626742376,
            "range": "1960.868 to 2017.049",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 225.06033850225873,
            "range": "224.285 to 228.044",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5187.165033188136,
            "range": "5103.122 to 5359.474",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 9759.993860812338,
            "range": "9719.887 to 9814.863",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4561.9961513790895,
            "range": "4501.650 to 4584.442",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9253.78295369679,
            "range": "9226.912 to 9385.655",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5105.043326254727,
            "range": "5098.010 to 5254.687",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 9791.769941800752,
            "range": "9701.074 to 9847.693",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5171.957224383917,
            "range": "5135.847 to 5276.615",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 9798.870956658322,
            "range": "9658.207 to 9840.164",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 7606.191973847368,
            "range": "7433.676 to 7668.491",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 13121.515267921088,
            "range": "13023.125 to 13209.884",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 6773.754693751924,
            "range": "6715.098 to 6822.059",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 12443.306057978196,
            "range": "12336.995 to 12628.038",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 7607.789694496358,
            "range": "7571.108 to 7701.440",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 13071.533849383364,
            "range": "13001.166 to 13200.635",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 7547.320477711852,
            "range": "7476.218 to 7650.659",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 13049.740884909823,
            "range": "12953.709 to 13340.182",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5218.75559610393,
            "range": "5202.794 to 5292.149",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 10558.60589013898,
            "range": "10510.206 to 10802.101",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4537.838332756033,
            "range": "4490.795 to 4582.300",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9308.429675210511,
            "range": "9228.333 to 9338.141",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5210.847541771206,
            "range": "5185.362 to 5298.845",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 10603.134957173448,
            "range": "10527.061 to 10702.001",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5216.729016346128,
            "range": "5182.864 to 5259.848",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 10655.84673035309,
            "range": "10494.459 to 10802.631",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5371.526276987888,
            "range": "5278.839 to 5475.469",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 10092.370554512709,
            "range": "10010.665 to 10128.969",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4531.797475185958,
            "range": "4503.062 to 4586.573",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9277.55628374948,
            "range": "9219.292 to 9305.077",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5340.911399866041,
            "range": "5306.613 to 5419.110",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 10129.794553952448,
            "range": "10059.926 to 10207.819",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5374.095358251996,
            "range": "5297.768 to 5409.591",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 10099.51113704399,
            "range": "10014.361 to 10117.307",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 14902.245264727815,
            "range": "14784.393 to 15253.241",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 226.360639985673,
            "range": "223.768 to 226.761",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 14868.679354602127,
            "range": "14755.232 to 15173.996",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 295.6696904155178,
            "range": "292.135 to 297.331",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 14961.259029387573,
            "range": "14799.629 to 15213.241",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 226.33200998027155,
            "range": "223.760 to 227.476",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 14919.68380249887,
            "range": "14877.942 to 15313.902",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 225.97867227395614,
            "range": "225.406 to 229.475",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 40543.328591187514,
            "range": "39980.728 to 40946.218",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 55292.280803080306,
            "range": "54748.474 to 55746.721",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 36038.549273586556,
            "range": "35839.205 to 36655.463",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 50918.4292535813,
            "range": "50746.862 to 51302.297",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 40965.301559454194,
            "range": "40106.764 to 43795.364",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 55524.84931880109,
            "range": "55354.126 to 55775.451",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 40475.38636843216,
            "range": "40332.022 to 40740.995",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 55424.63205728449,
            "range": "54859.720 to 55743.347",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 59386.978154642136,
            "range": "58772.469 to 61201.248",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 78804.85837922896,
            "range": "78372.406 to 79544.121",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 53934.765807327,
            "range": "53631.307 to 55805.969",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 73513.66890130354,
            "range": "73371.518 to 74562.014",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 59092.736983540475,
            "range": "58317.216 to 60369.564",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 78689.04798464492,
            "range": "78409.554 to 81071.785",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 59336.69408969409,
            "range": "58830.241 to 63754.009",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 78285.04549214226,
            "range": "77763.371 to 79094.105",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 40826.5279628508,
            "range": "40580.844 to 41045.240",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 60820.34058402861,
            "range": "60453.172 to 61051.565",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 36286.24769481106,
            "range": "36004.573 to 36720.298",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 51129.230206757435,
            "range": "50825.212 to 51234.751",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 40878.90143737166,
            "range": "40601.976 to 41725.894",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 60995.06211936662,
            "range": "60368.046 to 62332.892",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 40777.132140679,
            "range": "40587.336 to 41239.943",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 60887.95472263868,
            "range": "60387.204 to 61239.283",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 41353.66759277634,
            "range": "40396.738 to 41838.069",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 57680.912280701756,
            "range": "56887.904 to 58878.666",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 36787.020488152506,
            "range": "36608.695 to 37559.949",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 51346.74148091212,
            "range": "51037.667 to 51556.513",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 41903.02867383513,
            "range": "40935.404 to 44483.357",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 57977.57530375812,
            "range": "57566.688 to 60685.812",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 41403.70646964856,
            "range": "40053.883 to 41775.715",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 57821.93169319826,
            "range": "57328.457 to 59013.145",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 83561.37999999999,
            "range": "81065 to 93109",
            "unit": "ns/request",
            "extra": "p95 latency 105.7 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 52233.71,
            "range": "47080 to 52745",
            "unit": "ns/request",
            "extra": "p95 latency 58.2 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 60517.35875000001,
            "range": "59704 to 60736",
            "unit": "ns/request",
            "extra": "p95 latency 1070.8 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed1b5538a38dc678acd108eee8d5562b1baf24f1",
          "message": "Merge pull request #145 from Jotrorox/dependabot/npm_and_yarn/docs/npm_and_yarn-b7408c6a29\n\nbuild(deps): bump astro from 7.3.3 to 7.4.7 in /docs in the npm_and_yarn group across 1 directory",
          "timestamp": "2026-11-15T11:28:29Z",
          "url": "https://github.com/Jotrorox/dodo/commit/ed1b5538a38dc678acd108eee8d5562b1baf24f1"
        },
        "date": 1798461945610,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 97.39743208950425,
            "range": "95.689 to 101.051",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 220.88935727094787,
            "range": "216.587 to 227.315",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 178.724644,
            "range": "174.794 to 185.248",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 1650.6224571466685,
            "range": "1637.608 to 1666.478",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 928.948847028256,
            "range": "920.793 to 933.816",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 14682.209316037735,
            "range": "14657.433 to 15120.651",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 58827.5859929078,
            "range": "58638.538 to 61405.539",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 5069.254367715253,
            "range": "4823.048 to 5178.600",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 794.5380522618533,
            "range": "789.159 to 806.230",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 301921.6900311526,
            "range": "294920.333 to 315242.051",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 5748.253276737316,
            "range": "5707.591 to 5911.571",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 4766887.05,
            "range": "4611130.375 to 4932841.875",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 26966.745808913725,
            "range": "26771.941 to 28216.969",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 172.629826,
            "range": "172.279 to 205.308",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 101.5504441272816,
            "range": "99.404 to 102.193",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.3799933946164469,
            "range": "1.364 to 1.460",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 90.96894329428243,
            "range": "90.148 to 92.229",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 189.061355,
            "range": "187.911 to 192.948",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 69.24876621003393,
            "range": "67.851 to 69.623",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.3725333759497063,
            "range": "1.363 to 1.394",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 57.462805950248416,
            "range": "57.070 to 58.820",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 413.52997546380914,
            "range": "410.214 to 418.450",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 799.7114447036012,
            "range": "787.998 to 821.722",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 528.0646305002322,
            "range": "524.281 to 547.467",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1193.1406427985253,
            "range": "1176.331 to 1207.862",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 68.26183614656237,
            "range": "67.956 to 68.987",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 172.380591,
            "range": "170.863 to 176.220",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 239.67260305528916,
            "range": "237.114 to 244.587",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 688.4917616599425,
            "range": "658.946 to 706.827",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 997.4024901596046,
            "range": "986.064 to 1019.384",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 2954.0305241102787,
            "range": "2796.392 to 3077.929",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 319.99409454212554,
            "range": "319.356 to 320.641",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 628.2277883041388,
            "range": "620.909 to 639.416",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 1747.2120481512736,
            "range": "1718.918 to 1990.377",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1230.6343735414614,
            "range": "1207.922 to 1473.779",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 2794.7995456011668,
            "range": "2779.575 to 2829.261",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 23166.760157568937,
            "range": "22341.148 to 23633.108",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 26.968293757539485,
            "range": "26.485 to 27.899",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 20.988128719694366,
            "range": "20.377 to 23.105",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 96.33859513110343,
            "range": "93.132 to 98.279",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 19.05472125407264,
            "range": "18.739 to 19.246",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 434.79320995739033,
            "range": "423.449 to 451.872",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 43.274524425737944,
            "range": "42.427 to 45.277",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 43.009837996230736,
            "range": "42.653 to 43.546",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 533.4805046081923,
            "range": "522.428 to 548.843",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 71.63666717691979,
            "range": "71.117 to 74.810",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 39.10494305838725,
            "range": "38.909 to 39.457",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 1910.8167260127116,
            "range": "1894.865 to 1947.262",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 79.20579041714092,
            "range": "78.141 to 83.856",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 99.73983359383509,
            "range": "98.145 to 101.131",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 14787.860262965669,
            "range": "14566.971 to 15122.677",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2110.6171677930924,
            "range": "2101.369 to 2171.676",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 129.8901450503229,
            "range": "129.720 to 134.291",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 33.934374559876964,
            "range": "33.626 to 35.441",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 3.120534627205123,
            "range": "3.034 to 3.226",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 50.990555132148295,
            "range": "50.213 to 52.064",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 24.82067131305255,
            "range": "24.497 to 25.111",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 102.44144713338893,
            "range": "99.038 to 106.138",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 84.80668176840337,
            "range": "84.117 to 85.853",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 110.5808111340997,
            "range": "109.817 to 113.767",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 101.04068740971164,
            "range": "97.798 to 105.841",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 101.19544660923131,
            "range": "100.501 to 103.871",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 87.02190016931038,
            "range": "85.350 to 92.327",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 103.55948922085365,
            "range": "100.636 to 106.661",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 86.5077413320132,
            "range": "85.707 to 88.159",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 251.9685121875845,
            "range": "241.159 to 271.827",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 407.43199767944304,
            "range": "399.274 to 461.817",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 198.10209580107485,
            "range": "196.827 to 202.240",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 363.99472980530277,
            "range": "359.016 to 371.728",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 249.97676535811047,
            "range": "246.155 to 256.952",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 407.5182736868055,
            "range": "398.606 to 418.533",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 250.50905301129984,
            "range": "246.885 to 252.475",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 400.8173267883239,
            "range": "396.542 to 409.361",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 341.53121935215916,
            "range": "336.458 to 346.894",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 627.3177710749324,
            "range": "611.276 to 638.246",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 288.1404755483897,
            "range": "282.261 to 296.924",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 568.0996639349095,
            "range": "563.281 to 592.586",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 341.94130644575273,
            "range": "337.430 to 347.591",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 625.4715732026854,
            "range": "608.954 to 626.833",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 358.51551182040834,
            "range": "347.631 to 364.550",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 644.6115794340726,
            "range": "639.974 to 655.619",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 262.05926571137985,
            "range": "255.561 to 270.741",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 494.92004332298177,
            "range": "491.163 to 504.315",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 195.136369,
            "range": "193.671 to 198.965",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 358.691822549489,
            "range": "357.672 to 369.174",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 261.5491147072083,
            "range": "258.287 to 266.442",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 498.7975825739756,
            "range": "488.856 to 504.144",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 264.42674980106324,
            "range": "260.377 to 276.588",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 498.4025904653502,
            "range": "489.078 to 503.230",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 351.223948276599,
            "range": "337.024 to 367.644",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 569.932051734274,
            "range": "557.420 to 579.064",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 196.090987,
            "range": "191.443 to 201.229",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 366.4637772329895,
            "range": "363.353 to 379.283",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 348.4676177087501,
            "range": "330.460 to 367.269",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 555.4086470356007,
            "range": "545.172 to 576.452",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 352.6593261151718,
            "range": "335.399 to 426.970",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 558.6391743398567,
            "range": "546.835 to 582.352",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 535.8777115736103,
            "range": "533.351 to 559.804",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 189.621717,
            "range": "183.232 to 196.421",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 540.3483797624417,
            "range": "535.362 to 561.188",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 229.4104011317752,
            "range": "227.243 to 233.987",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 535.037403119268,
            "range": "526.496 to 551.988",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 186.507725,
            "range": "184.229 to 190.960",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 534.3831566624436,
            "range": "530.709 to 541.570",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 184.832373,
            "range": "184.189 to 190.257",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1345.99237523431,
            "range": "1341.099 to 1487.307",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2179.446820822113,
            "range": "2160.058 to 2195.539",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1175.404055219511,
            "range": "1160.737 to 1190.317",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 1995.7177715743176,
            "range": "1985.745 to 2030.582",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1352.2414100940478,
            "range": "1341.849 to 1374.786",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2203.684357853415,
            "range": "2164.395 to 2266.041",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1402.8979927653459,
            "range": "1351.396 to 1462.354",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2275.483583499989,
            "range": "2190.879 to 2319.005",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 2079.277823891878,
            "range": "2027.668 to 2103.796",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 3096.7628537548007,
            "range": "3036.000 to 3129.762",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1824.9321534456576,
            "range": "1731.698 to 1832.111",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 2888.376244797068,
            "range": "2783.916 to 2958.978",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 2068.6291203893065,
            "range": "2013.935 to 2139.570",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 3000.3905712958663,
            "range": "2960.780 to 3119.422",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 2090.554573437045,
            "range": "2001.766 to 2156.814",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 3112.397095454477,
            "range": "3063.273 to 3236.077",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1385.2345375916245,
            "range": "1360.533 to 1449.921",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2482.502880184332,
            "range": "2479.542 to 2497.651",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1208.8398094404974,
            "range": "1168.768 to 1243.919",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 2048.2628053823964,
            "range": "1976.665 to 2126.518",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1462.6235832838909,
            "range": "1414.676 to 1500.135",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2632.7752529351296,
            "range": "2603.725 to 2680.033",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1467.476866437496,
            "range": "1448.741 to 1507.207",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2660.0170494178246,
            "range": "2621.982 to 2696.042",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1496.6800839359403,
            "range": "1462.961 to 1539.299",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2343.452579293836,
            "range": "2314.619 to 2416.245",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1216.7759171831885,
            "range": "1162.827 to 1223.481",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2087.941972268487,
            "range": "2024.312 to 2120.243",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1488.9262071877913,
            "range": "1471.596 to 1571.016",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2328.1648901079825,
            "range": "2291.023 to 2400.761",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1479.1541370815823,
            "range": "1471.610 to 1506.633",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2324.8662739358165,
            "range": "2311.834 to 2355.833",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 1998.0880639135908,
            "range": "1967.173 to 2085.925",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 228.80800771937533,
            "range": "223.985 to 230.578",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 2034.7236386331722,
            "range": "1993.009 to 2116.376",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 304.9466411535149,
            "range": "292.921 to 358.491",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 2047.6319099929128,
            "range": "1985.067 to 2135.723",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 232.37647146405504,
            "range": "230.482 to 237.013",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 2050.377117309993,
            "range": "1993.713 to 2084.599",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 232.18315478026756,
            "range": "225.557 to 239.943",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5196.033048984718,
            "range": "5149.298 to 5313.582",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 9873.371317985322,
            "range": "9772.339 to 10151.431",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4586.993039126479,
            "range": "4463.328 to 4692.116",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9321.480470764758,
            "range": "9218.978 to 9657.624",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5220.064584055228,
            "range": "5155.874 to 5396.322",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 9925.70799820153,
            "range": "9808.878 to 10088.380",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5197.880988693137,
            "range": "5132.805 to 5307.668",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 9851.102354803601,
            "range": "9738.101 to 10221.170",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 7617.2588208426905,
            "range": "7552.035 to 7878.254",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 13202.60702420503,
            "range": "13025.179 to 13792.709",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 6781.492249299422,
            "range": "6721.147 to 6976.829",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 12516.833257462444,
            "range": "12387.704 to 12850.732",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 7792.179729677988,
            "range": "7594.376 to 8031.671",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 13225.259027637683,
            "range": "13041.978 to 13816.805",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 7918.140426015767,
            "range": "7493.822 to 8128.452",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 13524.99136282719,
            "range": "13220.891 to 13698.033",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5429.43071982874,
            "range": "5277.082 to 5506.104",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 11012.555862613503,
            "range": "10708.453 to 11201.542",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4583.90360660161,
            "range": "4497.252 to 4724.032",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9316.074949674641,
            "range": "9224.060 to 9395.004",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5320.52088004854,
            "range": "5231.507 to 5367.946",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 11003.81267246869,
            "range": "10714.343 to 11046.504",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5390.7361792185,
            "range": "5296.191 to 5711.984",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 11010.322882623386,
            "range": "10642.660 to 11120.194",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5549.3676638138895,
            "range": "5428.739 to 5703.658",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 10523.513343965975,
            "range": "10341.791 to 10701.517",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4756.913175627916,
            "range": "4581.169 to 4939.841",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9793.505476772616,
            "range": "9421.151 to 10061.219",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5525.926678131739,
            "range": "5377.731 to 6086.447",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 10200.50906161901,
            "range": "10187.714 to 10418.766",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5439.6607069655975,
            "range": "5337.049 to 6114.758",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 10246.663226565424,
            "range": "10078.096 to 10968.619",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 15101.224518834719,
            "range": "14811.404 to 15249.837",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 225.72081084685698,
            "range": "224.316 to 229.525",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 15044.667082683307,
            "range": "14852.446 to 15375.039",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 295.3528367737231,
            "range": "293.565 to 298.460",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 14958.499207846096,
            "range": "14799.881 to 15441.402",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 229.35123766642874,
            "range": "224.689 to 245.268",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 14959.378961464068,
            "range": "14887.696 to 15467.458",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 229.40180778428746,
            "range": "225.501 to 233.397",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 40753.78171868667,
            "range": "40443.200 to 41487.666",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 55530.92919852733,
            "range": "55064.419 to 57050.323",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 37537.18357035928,
            "range": "36188.500 to 37944.337",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 52468.74518479958,
            "range": "51085.309 to 55223.938",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 40511.55223880597,
            "range": "40005.732 to 41014.834",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 55173.40340575455,
            "range": "54648.661 to 56646.578",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 41043.30952875233,
            "range": "39766.601 to 42041.327",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 55235.99749791493,
            "range": "54529.675 to 57121.545",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 58686.78609310548,
            "range": "58417.088 to 59839.043",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 78643.50555081127,
            "range": "78315.899 to 96156.954",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 54441.3439544808,
            "range": "52854.277 to 55839.583",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 74054.77000372163,
            "range": "73157.718 to 74452.543",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 59236.72067679954,
            "range": "58472.176 to 61387.779",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 79197.69056012534,
            "range": "78424.528 to 80064.909",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 59408.66159481544,
            "range": "58039.495 to 61449.069",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 78217.95624753647,
            "range": "77556.780 to 81052.423",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 41375.95613515116,
            "range": "40785.233 to 43904.247",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 61461.53698135899,
            "range": "60776.870 to 64289.326",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 36398.69622331691,
            "range": "36149.698 to 37412.604",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 51113.12480417755,
            "range": "50796.110 to 51903.925",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 41038.66555253812,
            "range": "40572.603 to 41843.992",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 61429.25799701046,
            "range": "61132.508 to 62377.520",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 40905.31053525913,
            "range": "40635.710 to 42394.260",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 60868.998153277935,
            "range": "60530.210 to 63844.683",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 41473.19962840628,
            "range": "41081.234 to 42125.827",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 57546.062350835324,
            "range": "57317.012 to 58982.997",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 36835.3954248366,
            "range": "35635.256 to 37359.222",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 51526.258273202286,
            "range": "51068.420 to 53558.098",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 41596.51490894537,
            "range": "41366.362 to 42592.185",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 58789.46260869565,
            "range": "56997.410 to 60297.691",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 41476.52849860983,
            "range": "40714.017 to 41752.300",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 57628.11042600897,
            "range": "57002.827 to 60467.772",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 93635.11,
            "range": "82580 to 98840",
            "unit": "ns/request",
            "extra": "p95 latency 111.7 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 48608.97,
            "range": "47180 to 52991",
            "unit": "ns/request",
            "extra": "p95 latency 55.5 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 60584.624375,
            "range": "60025 to 61259",
            "unit": "ns/request",
            "extra": "p95 latency 1084.8 us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Johannes Müller",
            "username": "Jotrorox",
            "email": "mail@jotrorox.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed1b5538a38dc678acd108eee8d5562b1baf24f1",
          "message": "Merge pull request #145 from Jotrorox/dependabot/npm_and_yarn/docs/npm_and_yarn-b7408c6a29\n\nbuild(deps): bump astro from 7.3.3 to 7.4.7 in /docs in the npm_and_yarn group across 1 directory",
          "timestamp": "2026-11-15T11:28:29Z",
          "url": "https://github.com/Jotrorox/dodo/commit/ed1b5538a38dc678acd108eee8d5562b1baf24f1"
        },
        "date": 1798545616534,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "json.parse.record -O3",
            "value": 114.00584026477524,
            "range": "111.381 to 130.720",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.derived -O3",
            "value": 256.28523888200647,
            "range": "252.851 to 262.917",
            "unit": "ns/op"
          },
          {
            "name": "json.encode.derived -O3",
            "value": 218.4838693744594,
            "range": "216.544 to 248.208",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.escaped -O3",
            "value": 1832.2018705715636,
            "range": "1785.246 to 1884.827",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_256 -O3",
            "value": 857.643855590155,
            "range": "838.933 to 949.792",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_4096 -O3",
            "value": 13427.13185325572,
            "range": "13042.532 to 14218.385",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.array_16384 -O3",
            "value": 53354.01839329186,
            "range": "52641.844 to 53873.710",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_32 -O3",
            "value": 6440.5072803831445,
            "range": "6301.673 to 6549.327",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_32 -O3",
            "value": 850.0588016905324,
            "range": "836.270 to 978.019",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_256 -O3",
            "value": 406867.11788617884,
            "range": "392405.705 to 408715.913",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_256 -O3",
            "value": 6251.878177966101,
            "range": "6193.177 to 6498.664",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.object_1024 -O3",
            "value": 6453267,
            "range": "6370571.862 to 6634380.310",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.object_1024 -O3",
            "value": 29131.04908877131,
            "range": "28685.844 to 33130.747",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.ascii -O3",
            "value": 183.772514,
            "range": "181.999 to 187.384",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.ascii -O3",
            "value": 106.52780517796036,
            "range": "103.542 to 117.510",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.ascii -O3",
            "value": 1.4484279881088136,
            "range": "1.435 to 1.458",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.ascii -O3",
            "value": 95.74175048819309,
            "range": "94.821 to 99.173",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.utf8 -O3",
            "value": 200.171404,
            "range": "197.779 to 201.735",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.utf8 -O3",
            "value": 73.96046062206187,
            "range": "71.728 to 79.909",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.utf8 -O3",
            "value": 1.4540491396305293,
            "range": "1.443 to 1.629",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.utf8 -O3",
            "value": 60.5258981251185,
            "range": "60.049 to 62.613",
            "unit": "ns/op"
          },
          {
            "name": "json.string.parse.escaped -O3",
            "value": 427.3724450074555,
            "range": "420.503 to 431.149",
            "unit": "ns/op"
          },
          {
            "name": "json.string.equal.escaped -O3",
            "value": 849.0295075192286,
            "range": "841.009 to 870.017",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decoded_len.escaped -O3",
            "value": 557.4340341035875,
            "range": "542.019 to 573.282",
            "unit": "ns/op"
          },
          {
            "name": "json.string.decode.escaped -O3",
            "value": 1250.7055488608196,
            "range": "1234.466 to 1266.633",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_16 -O3",
            "value": 73.2410098498558,
            "range": "72.231 to 73.724",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_16 -O3",
            "value": 182.593108,
            "range": "178.206 to 188.032",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_64 -O3",
            "value": 255.57188302981777,
            "range": "250.744 to 257.984",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_64 -O3",
            "value": 732.1024701335207,
            "range": "706.830 to 752.141",
            "unit": "ns/op"
          },
          {
            "name": "json.parse.fixed_array_256 -O3",
            "value": 875.8501973150815,
            "range": "863.472 to 889.817",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.fixed_array_256 -O3",
            "value": 3393.7323667579167,
            "range": "3382.465 to 3525.529",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_16 -O3",
            "value": 343.94544447188946,
            "range": "342.261 to 349.187",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_16 -O3",
            "value": 666.3478300485015,
            "range": "658.668 to 690.684",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_16 -O3",
            "value": 1833.2670847670847,
            "range": "1818.918 to 1887.036",
            "unit": "ns/op"
          },
          {
            "name": "json.parse_indexed.struct_64 -O3",
            "value": 1283.285158957946,
            "range": "1269.182 to 1382.411",
            "unit": "ns/op"
          },
          {
            "name": "json.decode_indexed.struct_64 -O3",
            "value": 2912.5414115794997,
            "range": "2859.593 to 2928.294",
            "unit": "ns/op"
          },
          {
            "name": "json.decode.struct_64 -O3",
            "value": 20359.0548098434,
            "range": "20098.968 to 20849.605",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.8 -O3",
            "value": 32.050601265360626,
            "range": "31.775 to 32.529",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.8 -O3",
            "value": 21.67762228419029,
            "range": "21.327 to 22.377",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.8 -O3",
            "value": 96.12695948568246,
            "range": "94.824 to 98.785",
            "unit": "ns/op"
          },
          {
            "name": "web.decode_path -O3",
            "value": 18.952765554868563,
            "range": "18.830 to 19.358",
            "unit": "ns/op"
          },
          {
            "name": "web.application -O3",
            "value": 459.8875471324902,
            "range": "450.597 to 480.343",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.64 -O3",
            "value": 46.29945222140727,
            "range": "45.518 to 47.832",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.64 -O3",
            "value": 45.70471244752554,
            "range": "45.326 to 48.394",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.64 -O3",
            "value": 560.6639234793107,
            "range": "551.854 to 573.084",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.256 -O3",
            "value": 68.77956413678454,
            "range": "67.346 to 76.321",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.256 -O3",
            "value": 41.33789503433331,
            "range": "40.876 to 42.118",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.256 -O3",
            "value": 1988.9049178375803,
            "range": "1974.412 to 1993.505",
            "unit": "ns/op"
          },
          {
            "name": "web.router.sorted.2048 -O3",
            "value": 81.21226252073215,
            "range": "80.462 to 90.989",
            "unit": "ns/op"
          },
          {
            "name": "web.router.indexed.2048 -O3",
            "value": 78.45341700791582,
            "range": "77.949 to 78.990",
            "unit": "ns/op"
          },
          {
            "name": "web.router.unsorted.2048 -O3",
            "value": 15343.922069968614,
            "range": "15199.071 to 17219.482",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.indexed.32 -O3",
            "value": 2239.4381983591,
            "range": "2224.344 to 2346.046",
            "unit": "ns/op"
          },
          {
            "name": "web.headers.sequential.32 -O3",
            "value": 137.22812264578917,
            "range": "134.181 to 138.386",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.uncached -O3",
            "value": 35.75765899088682,
            "range": "35.657 to 36.524",
            "unit": "ns/op"
          },
          {
            "name": "web.parameters.captured -O3",
            "value": 3.243760534166076,
            "range": "3.204 to 3.277",
            "unit": "ns/op"
          },
          {
            "name": "web.path.checked -O3",
            "value": 52.92830358327238,
            "range": "51.439 to 58.588",
            "unit": "ns/op"
          },
          {
            "name": "web.path.validated -O3",
            "value": 25.248971310806503,
            "range": "24.998 to 25.584",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.8 -O3",
            "value": 105.90114418285835,
            "range": "104.702 to 110.607",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.8 -O3",
            "value": 89.93232171360388,
            "range": "89.065 to 93.566",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.8 -O3",
            "value": 113.2747755704544,
            "range": "111.846 to 124.462",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.8 -O3",
            "value": 102.64044409423852,
            "range": "101.883 to 105.318",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.8 -O3",
            "value": 107.81985819901263,
            "range": "103.690 to 110.304",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.8 -O3",
            "value": 90.02183456804794,
            "range": "88.996 to 92.303",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.8 -O3",
            "value": 106.22619137183263,
            "range": "104.981 to 110.687",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.8 -O3",
            "value": 90.64064003349448,
            "range": "89.481 to 93.239",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.8 -O3",
            "value": 260.4158180131546,
            "range": "258.428 to 263.632",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.8 -O3",
            "value": 420.3745692596564,
            "range": "413.773 to 423.366",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.8 -O3",
            "value": 205.02791105613343,
            "range": "203.421 to 213.973",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.8 -O3",
            "value": 379.74624114071963,
            "range": "374.606 to 428.423",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.8 -O3",
            "value": 260.6910703717742,
            "range": "258.448 to 267.688",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.8 -O3",
            "value": 419.44345153931715,
            "range": "412.338 to 430.173",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.8 -O3",
            "value": 263.10984944671293,
            "range": "254.451 to 268.615",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.8 -O3",
            "value": 426.8055847142036,
            "range": "421.750 to 428.756",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.8 -O3",
            "value": 353.88628253752375,
            "range": "348.590 to 364.659",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.8 -O3",
            "value": 656.8121771386402,
            "range": "617.704 to 666.713",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.8 -O3",
            "value": 303.793002250818,
            "range": "302.649 to 307.928",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.8 -O3",
            "value": 607.0998975549996,
            "range": "600.941 to 617.926",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.8 -O3",
            "value": 361.24864251474145,
            "range": "355.355 to 363.594",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.8 -O3",
            "value": 662.481481974679,
            "range": "646.482 to 675.252",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.8 -O3",
            "value": 361.1750169671652,
            "range": "354.500 to 365.178",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.8 -O3",
            "value": 655.6200719584364,
            "range": "651.398 to 660.594",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.8 -O3",
            "value": 277.81577729940767,
            "range": "274.264 to 282.895",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.8 -O3",
            "value": 525.2101881378815,
            "range": "518.356 to 529.568",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.8 -O3",
            "value": 205.20163350671686,
            "range": "202.241 to 208.578",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.8 -O3",
            "value": 376.28924651913786,
            "range": "369.644 to 409.409",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.8 -O3",
            "value": 275.36602327459923,
            "range": "269.090 to 287.865",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.8 -O3",
            "value": 520.9631004429729,
            "range": "516.208 to 523.345",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.8 -O3",
            "value": 274.4254246822519,
            "range": "267.659 to 281.713",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.8 -O3",
            "value": 529.7229043615647,
            "range": "519.989 to 532.257",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.8 -O3",
            "value": 366.98575737987505,
            "range": "354.154 to 376.602",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.8 -O3",
            "value": 595.5366277640732,
            "range": "579.802 to 674.559",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.8 -O3",
            "value": 206.18528900274504,
            "range": "203.792 to 209.551",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.8 -O3",
            "value": 386.92548542186023,
            "range": "384.438 to 393.111",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.8 -O3",
            "value": 353.47043640343503,
            "range": "350.939 to 375.335",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.8 -O3",
            "value": 580.4315098430268,
            "range": "564.984 to 582.307",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.8 -O3",
            "value": 360.6517598990205,
            "range": "349.507 to 368.840",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.8 -O3",
            "value": 581.056982791197,
            "range": "564.956 to 585.550",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.64 -O3",
            "value": 565.6957790340067,
            "range": "552.344 to 580.500",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.64 -O3",
            "value": 195.662847,
            "range": "193.780 to 198.505",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.64 -O3",
            "value": 567.3259386149509,
            "range": "560.414 to 575.249",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.64 -O3",
            "value": 242.98479407172752,
            "range": "238.724 to 249.875",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.64 -O3",
            "value": 565.2275189175449,
            "range": "560.005 to 568.876",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.64 -O3",
            "value": 196.026004,
            "range": "193.800 to 202.790",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.64 -O3",
            "value": 567.9891028486711,
            "range": "562.144 to 578.540",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.64 -O3",
            "value": 197.977782,
            "range": "196.051 to 201.199",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.64 -O3",
            "value": 1438.0888621407928,
            "range": "1428.088 to 1456.146",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.64 -O3",
            "value": 2307.6631721456592,
            "range": "2229.153 to 2342.219",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.64 -O3",
            "value": 1236.7708056302815,
            "range": "1200.923 to 1369.024",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.64 -O3",
            "value": 2110.1626231835644,
            "range": "2065.102 to 2233.606",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.64 -O3",
            "value": 1426.830498986721,
            "range": "1414.092 to 1444.508",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.64 -O3",
            "value": 2306.4392032938517,
            "range": "2294.032 to 2313.361",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.64 -O3",
            "value": 1424.8997880758297,
            "range": "1406.099 to 1468.161",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.64 -O3",
            "value": 2295.401114495362,
            "range": "2227.096 to 2400.454",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.64 -O3",
            "value": 2113.5520941895143,
            "range": "2096.558 to 2212.851",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.64 -O3",
            "value": 3090.700768091801,
            "range": "3058.931 to 3168.316",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.64 -O3",
            "value": 1840.734340272633,
            "range": "1828.821 to 1848.817",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.64 -O3",
            "value": 2904.784188191069,
            "range": "2888.404 to 2927.029",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.64 -O3",
            "value": 2111.3627913746855,
            "range": "2094.534 to 2176.760",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.64 -O3",
            "value": 3088.130502514113,
            "range": "3036.635 to 3162.476",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.64 -O3",
            "value": 2094.964655390053,
            "range": "2081.531 to 2122.550",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.64 -O3",
            "value": 3082.147602331947,
            "range": "3067.897 to 3117.275",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.64 -O3",
            "value": 1453.0060243543805,
            "range": "1444.866 to 1469.467",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.64 -O3",
            "value": 2598.4267053891745,
            "range": "2583.627 to 2638.092",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.64 -O3",
            "value": 1245.9457283380898,
            "range": "1226.706 to 1308.373",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.64 -O3",
            "value": 2102.3579445151763,
            "range": "2082.828 to 2122.587",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.64 -O3",
            "value": 1457.5850165258905,
            "range": "1440.481 to 1462.642",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.64 -O3",
            "value": 2608.104728079325,
            "range": "2602.032 to 2634.312",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.64 -O3",
            "value": 1457.950583573487,
            "range": "1448.486 to 1521.776",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.64 -O3",
            "value": 2613.5231931954336,
            "range": "2594.113 to 2997.749",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.64 -O3",
            "value": 1538.5837639295275,
            "range": "1512.683 to 1559.055",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.64 -O3",
            "value": 2432.4104386776376,
            "range": "2392.190 to 2514.851",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.64 -O3",
            "value": 1241.964986411639,
            "range": "1214.096 to 1259.543",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.64 -O3",
            "value": 2127.239644147901,
            "range": "2112.019 to 2162.432",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.64 -O3",
            "value": 1536.6907391347725,
            "range": "1495.398 to 1574.359",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.64 -O3",
            "value": 2422.571092071861,
            "range": "2406.180 to 2671.339",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.64 -O3",
            "value": 1506.158480831989,
            "range": "1476.952 to 1555.079",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.64 -O3",
            "value": 2420.928434880643,
            "range": "2363.067 to 2462.416",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.256 -O3",
            "value": 2034.526773187025,
            "range": "1993.764 to 2062.846",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.256 -O3",
            "value": 235.56788181978695,
            "range": "227.670 to 238.325",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.256 -O3",
            "value": 2084.8224408738038,
            "range": "2027.785 to 2107.293",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.256 -O3",
            "value": 304.46535104689343,
            "range": "295.506 to 341.708",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.256 -O3",
            "value": 2067.4207334076964,
            "range": "2002.919 to 2107.806",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.256 -O3",
            "value": 236.250146669666,
            "range": "230.037 to 240.643",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.256 -O3",
            "value": 2089.9019689447764,
            "range": "2047.464 to 2151.795",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.256 -O3",
            "value": 236.27106470036858,
            "range": "227.052 to 237.559",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.256 -O3",
            "value": 5436.818831782005,
            "range": "5382.245 to 5644.868",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.256 -O3",
            "value": 10361.128905430907,
            "range": "10177.563 to 11798.412",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.256 -O3",
            "value": 4699.6238409306625,
            "range": "4552.962 to 4811.770",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.256 -O3",
            "value": 9752.294597146976,
            "range": "9660.457 to 9856.688",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.256 -O3",
            "value": 5492.086679089728,
            "range": "5275.185 to 6117.378",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.256 -O3",
            "value": 10293.474426197072,
            "range": "9789.262 to 10722.541",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.256 -O3",
            "value": 5417.820173021821,
            "range": "5173.161 to 5481.152",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.256 -O3",
            "value": 10098.969854200177,
            "range": "9831.821 to 10711.928",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.256 -O3",
            "value": 7974.851640047384,
            "range": "7902.194 to 8208.336",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.256 -O3",
            "value": 13863.95341202766,
            "range": "13452.978 to 14083.028",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.256 -O3",
            "value": 7199.28501219814,
            "range": "7027.978 to 7295.175",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.256 -O3",
            "value": 12862.347652476332,
            "range": "12765.115 to 13203.410",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.256 -O3",
            "value": 8010.212973500244,
            "range": "7749.604 to 8098.839",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.256 -O3",
            "value": 13818.233178573904,
            "range": "13456.916 to 14007.793",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.256 -O3",
            "value": 8041.487731678631,
            "range": "7756.129 to 8614.349",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.256 -O3",
            "value": 13657.6723095526,
            "range": "13337.206 to 15118.212",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.256 -O3",
            "value": 5431.259414111603,
            "range": "5310.488 to 5684.123",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.256 -O3",
            "value": 11071.103763323907,
            "range": "10702.482 to 11271.627",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.256 -O3",
            "value": 4778.406567822571,
            "range": "4703.171 to 4958.689",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.256 -O3",
            "value": 9843.2425049644,
            "range": "9731.993 to 9947.136",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.256 -O3",
            "value": 5523.483858267717,
            "range": "5453.670 to 5592.183",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.256 -O3",
            "value": 11186.469237678231,
            "range": "11053.036 to 11239.168",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.256 -O3",
            "value": 5473.437295228656,
            "range": "5422.067 to 5573.873",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.256 -O3",
            "value": 11180.39012912482,
            "range": "10989.086 to 12224.482",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.256 -O3",
            "value": 5728.42760715491,
            "range": "5385.140 to 6156.519",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.256 -O3",
            "value": 10781.121378147718,
            "range": "10491.568 to 10924.228",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.256 -O3",
            "value": 4809.855129266274,
            "range": "4708.601 to 4970.958",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.256 -O3",
            "value": 9819.386933426003,
            "range": "9673.271 to 9913.513",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.256 -O3",
            "value": 5729.42422683359,
            "range": "5676.072 to 6417.057",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.256 -O3",
            "value": 10851.196886991298,
            "range": "10777.794 to 11052.389",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.256 -O3",
            "value": 5734.413915336165,
            "range": "5622.558 to 5797.421",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.256 -O3",
            "value": 10802.381169772812,
            "range": "10630.412 to 10941.928",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.scan.2048 -O3",
            "value": 16055.3619,
            "range": "15944.287 to 16630.445",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.hit.indexed.2048 -O3",
            "value": 244.1035749520847,
            "range": "239.397 to 247.549",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.scan.2048 -O3",
            "value": 16174.692926557273,
            "range": "15918.903 to 16582.851",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.miss.indexed.2048 -O3",
            "value": 318.9409903073781,
            "range": "314.724 to 320.846",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.scan.2048 -O3",
            "value": 16181.6283,
            "range": "15732.111 to 16287.133",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.head.indexed.2048 -O3",
            "value": 244.92581730321513,
            "range": "239.399 to 250.160",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.scan.2048 -O3",
            "value": 16127.3742,
            "range": "15732.791 to 16696.010",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.distinct.method_not_allowed.indexed.2048 -O3",
            "value": 247.80228624594636,
            "range": "243.612 to 250.409",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.scan.2048 -O3",
            "value": 43154.5234720992,
            "range": "41795.617 to 44608.589",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.hit.indexed.2048 -O3",
            "value": 58693.3045427376,
            "range": "57671.674 to 60054.328",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.scan.2048 -O3",
            "value": 38764.51204209674,
            "range": "38198.617 to 39106.093",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.miss.indexed.2048 -O3",
            "value": 54245.329090426945,
            "range": "54115.015 to 56887.935",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.scan.2048 -O3",
            "value": 43392.35216195951,
            "range": "42953.316 to 44114.029",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.head.indexed.2048 -O3",
            "value": 59020.18501307,
            "range": "57894.038 to 63856.046",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.scan.2048 -O3",
            "value": 43497.27572947297,
            "range": "42915.643 to 47672.118",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.shared.method_not_allowed.indexed.2048 -O3",
            "value": 59899.6370967742,
            "range": "56030.380 to 61268.737",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.scan.2048 -O3",
            "value": 63674.20563569272,
            "range": "63472.526 to 64413.489",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.hit.indexed.2048 -O3",
            "value": 85500.64394932285,
            "range": "84954.983 to 87469.170",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.scan.2048 -O3",
            "value": 57662.547219770524,
            "range": "56795.697 to 59110.727",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.miss.indexed.2048 -O3",
            "value": 79542.14633157682,
            "range": "77638.140 to 80040.139",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.scan.2048 -O3",
            "value": 63266.4299501868,
            "range": "60369.274 to 64805.671",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.head.indexed.2048 -O3",
            "value": 83981.5325321177,
            "range": "81308.116 to 85167.714",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.scan.2048 -O3",
            "value": 61516.65910585142,
            "range": "59857.515 to 62894.683",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.nested.method_not_allowed.indexed.2048 -O3",
            "value": 82673.12612612612,
            "range": "79303.514 to 90808.073",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.scan.2048 -O3",
            "value": 43337.28683061365,
            "range": "41674.375 to 44182.153",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.hit.indexed.2048 -O3",
            "value": 63845.44606413994,
            "range": "62272.243 to 64950.808",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.scan.2048 -O3",
            "value": 37247.048035823325,
            "range": "36190.481 to 38543.923",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.miss.indexed.2048 -O3",
            "value": 53687.31667988369,
            "range": "51751.500 to 56553.126",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.scan.2048 -O3",
            "value": 43212.18605627887,
            "range": "41874.123 to 43992.773",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.head.indexed.2048 -O3",
            "value": 64589.20523459942,
            "range": "63672.128 to 66584.192",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.scan.2048 -O3",
            "value": 43024.28429297206,
            "range": "41995.971 to 44400.085",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.wildcard.method_not_allowed.indexed.2048 -O3",
            "value": 63900.20579174368,
            "range": "61336.991 to 65214.195",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.scan.2048 -O3",
            "value": 42899.40966122961,
            "range": "41698.732 to 44195.425",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.hit.indexed.2048 -O3",
            "value": 58220.74694849658,
            "range": "57453.446 to 60205.279",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.scan.2048 -O3",
            "value": 37971.89884666289,
            "range": "37091.456 to 38638.972",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.miss.indexed.2048 -O3",
            "value": 52563.39302820649,
            "range": "51435.164 to 59095.940",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.scan.2048 -O3",
            "value": 43246.36587164986,
            "range": "41834.480 to 46275.387",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.head.indexed.2048 -O3",
            "value": 60481.293982147996,
            "range": "58121.477 to 68288.533",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.scan.2048 -O3",
            "value": 44140.48576321987,
            "range": "43046.572 to 44542.499",
            "unit": "ns/op"
          },
          {
            "name": "web.dynamic.mixed.method_not_allowed.indexed.2048 -O3",
            "value": 61090.671449487556,
            "range": "57747.957 to 68571.174",
            "unit": "ns/op"
          },
          {
            "name": "http.serial.c1 -O3",
            "value": 89145.765,
            "range": "87945 to 93949",
            "unit": "ns/request",
            "extra": "p95 latency 112.0 us"
          },
          {
            "name": "http.concurrent.c1 -O3",
            "value": 50835.565,
            "range": "48494 to 53929",
            "unit": "ns/request",
            "extra": "p95 latency 62.2 us"
          },
          {
            "name": "http.concurrent.c8 -O3",
            "value": 63441.316875,
            "range": "61826 to 65021",
            "unit": "ns/request",
            "extra": "p95 latency 1124.5 us"
          }
        ]
      }
    ]
  }
}