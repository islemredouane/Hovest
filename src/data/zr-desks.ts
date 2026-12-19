export interface ZrDesk {
  id: number;
  wilayaCode: string;
  commune: string;
  name: string;
  nameAr: string;
  type: "centre_de_tri" | "bureau";
  pickup: boolean;
  phone?: string;
  mapsUrl?: string;
}

/** Official ZR Express public network rules (verified from zrexpress.net, Apr/Dec 2026). */
export const ZR_SERVICE_RULES = {
  baseWeightKg: 5,
  maxWeightKg: 30,
  codMaxDzd: 150_000,
  codCommissionPct: 0,
  stopDeskHours: "08:00-20:00 (7/7)",
  stopDeskRetentionDays: 7,
  totalOffices: 80,
  pickupOffices: 77,
  coveredWilayas: 54,
  noOfficeWilayas: ["33", "37", "50", "56"] as const,
  supportPhone: "+213 (0) 23 00 00 00",
} as const;

/** All 80 official ZR Express offices & sorting hubs (sourced from zrexpress.net/en/offices). */
export const ZR_DESKS: ZrDesk[] = [
  {
    "id": 79,
    "wilayaCode": "01",
    "commune": "Adrar",
    "name": "Hub Adrar",
    "nameAr": "مكتب أدرار",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213661110053",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=27.87776595194334%2C-0.28428690891282976"
  },
  {
    "id": 80,
    "wilayaCode": "02",
    "commune": "Chlef",
    "name": "Hub Chlef",
    "nameAr": "مكتب الشلف",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770186232 / +213770994675",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.16609785781377%2C1.337542533874512"
  },
  {
    "id": 81,
    "wilayaCode": "02",
    "commune": "Tenes",
    "name": "Hub Ténès",
    "nameAr": "مكتب تـنـس",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770993572 / +213770994562",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.50778157051652%2C1.307952404022217"
  },
  {
    "id": 82,
    "wilayaCode": "03",
    "commune": "Laghouat",
    "name": "Hub Laghouat",
    "nameAr": "مكتب الأغواط",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213674403881 / +213770735683",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.79492332239261%2C2.8502708673477177"
  },
  {
    "id": 83,
    "wilayaCode": "04",
    "commune": "Ain Beida",
    "name": "Hub Ain El Beida",
    "nameAr": "مكتب عين البيضاء",
    "type": "bureau",
    "pickup": true,
    "phone": "+213698631234 / +213660737474",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.867673008513826%2C7.123539447784425"
  },
  {
    "id": 84,
    "wilayaCode": "04",
    "commune": "Oum El Bouaghi",
    "name": "Oum El Bouaghi",
    "nameAr": "مكتب أم بواقي",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213698631234 / +213672961016",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.87006853800433%2C7.1135079860687265"
  },
  {
    "id": 85,
    "wilayaCode": "05",
    "commune": "Batna",
    "name": "Hub Batna",
    "nameAr": "مكتب باتنة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213659781234 / +213770555245",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.549253975212565%2C6.170078516006471"
  },
  {
    "id": 86,
    "wilayaCode": "06",
    "commune": "Akbou",
    "name": "Hub Akbou",
    "nameAr": "مكتب أقبو",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770104684 / +213770104578",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.4569496%2C4.5376825"
  },
  {
    "id": 87,
    "wilayaCode": "06",
    "commune": "Bejaia",
    "name": "Hub Bejaia",
    "nameAr": "مكتب بجاية",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770104684 / +213770603402",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.7437199%2C5.0485819"
  },
  {
    "id": 88,
    "wilayaCode": "07",
    "commune": "Biskra",
    "name": "Hub Biskra",
    "nameAr": "مكتب بسكرة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213771108793 / +213671996654",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=34.850221%2C5.6991077"
  },
  {
    "id": 89,
    "wilayaCode": "08",
    "commune": "Bechar",
    "name": "Hub Béchar",
    "nameAr": "مكتب بشار",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213673892326",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=31.617048316568876%2C-2.214828729629517"
  },
  {
    "id": 90,
    "wilayaCode": "09",
    "commune": "Blida",
    "name": "Hub Blida",
    "nameAr": "مكتب البليدة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213656935847",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.4979628%2C2.8269554"
  },
  {
    "id": 91,
    "wilayaCode": "09",
    "commune": "Bougara",
    "name": "Hub Bougara",
    "nameAr": "مكتب بوقرة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213771928094",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.5442213%2C3.0825766"
  },
  {
    "id": 92,
    "wilayaCode": "09",
    "commune": "Mouzaia",
    "name": "Hub Mouzaia",
    "nameAr": "مكتب موزاية",
    "type": "bureau",
    "pickup": true,
    "phone": "+213774531922",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.4654457%2C2.6849238"
  },
  {
    "id": 93,
    "wilayaCode": "10",
    "commune": "Bouira",
    "name": "Hub Bouira",
    "nameAr": "مكتب البويرة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213550372615 / +213770381812",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.3807922%2C3.88893"
  },
  {
    "id": 94,
    "wilayaCode": "11",
    "commune": "Tamanrasset",
    "name": "Hub Tamanrasset",
    "nameAr": "مكتب تامنراست",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770994257 / +213770994606",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=22.7995999%2C5.5134264"
  },
  {
    "id": 95,
    "wilayaCode": "12",
    "commune": "Tebessa",
    "name": "Hub Tebessa",
    "nameAr": "مكتب تبسة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213659430681 / +213775647514",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.410698%2C8.0903058"
  },
  {
    "id": 96,
    "wilayaCode": "13",
    "commune": "Tlemcen",
    "name": "Hub Tlemcen",
    "nameAr": "مكتب تلمسان",
    "type": "bureau",
    "pickup": true,
    "phone": "+213660884156 / +213770396954",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=34.8948055%2C-1.3285538"
  },
  {
    "id": 97,
    "wilayaCode": "14",
    "commune": "Tiaret",
    "name": "Hub Tiaret",
    "nameAr": "مكتب تيارت",
    "type": "bureau",
    "pickup": true,
    "phone": "+213663971431 / +213770797231",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.36311435995687%2C1.3216053672048658"
  },
  {
    "id": 98,
    "wilayaCode": "15",
    "commune": "Tizi-Ouzou",
    "name": "Hub Tizi Ouzou",
    "nameAr": "مكتب تيزي وزو",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770599901 / +213770180602",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.7067375%2C4.0317803"
  },
  {
    "id": 99,
    "wilayaCode": "16",
    "commune": "Baraki",
    "name": "Hub Baraki",
    "nameAr": "مكتب براقي",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770183844",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.66097882586447%2C3.0929312003546188"
  },
  {
    "id": 100,
    "wilayaCode": "16",
    "commune": "Birkhadem",
    "name": "Hub Birkhadem",
    "nameAr": "مكتب بئرخادم",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770601836 / +213770780610",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.69960195108023%2C3.053518475099071"
  },
  {
    "id": 101,
    "wilayaCode": "16",
    "commune": "Bir Touta",
    "name": "Hub Birtouta",
    "nameAr": "مكتب بئرتوتة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770934922 / +213776062654",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.64108067996657%2C2.996430302415623"
  },
  {
    "id": 102,
    "wilayaCode": "16",
    "commune": "Bordj El Kiffan",
    "name": "Hub Lidou",
    "nameAr": "مكتب برج الكيفان",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770363902",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.74450854259234%2C3.1814706088619764"
  },
  {
    "id": 103,
    "wilayaCode": "16",
    "commune": "Cheraga",
    "name": "Hub Cheraga",
    "nameAr": "مكتب شراقة",
    "type": "bureau",
    "pickup": false,
    "phone": "+213770386357 / +213770386205",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.7566808%2C2.9569638"
  },
  {
    "id": 104,
    "wilayaCode": "16",
    "commune": "Kouba",
    "name": "Hub Kouba",
    "nameAr": "مكتب القبة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213660565382",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.72441687306054%2C3.0918691207053115"
  },
  {
    "id": 105,
    "wilayaCode": "16",
    "commune": "Les Eucalyptus",
    "name": "Hub El Jomhoria",
    "nameAr": "مكتب الجمهورية",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213560270437 / +213560270448",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.663977222910816%2C3.199945578040242"
  },
  {
    "id": 106,
    "wilayaCode": "16",
    "commune": "Ouled Fayet",
    "name": "Hub Ouled Fayet",
    "nameAr": "مكتب أولاد فايت",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770072703",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.7395285%2C2.9483184"
  },
  {
    "id": 107,
    "wilayaCode": "16",
    "commune": "Reghaia",
    "name": "Hub Reghaia",
    "nameAr": "مكتب رغاية",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770197298 / +213799575715",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.738856108182325%2C3.336909916042386"
  },
  {
    "id": 108,
    "wilayaCode": "17",
    "commune": "Djelfa",
    "name": "Hub Djelfa",
    "nameAr": "مكتب الجلفة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213657700176 / +213770451600",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=34.66185035778222%2C3.2462689624707375"
  },
  {
    "id": 109,
    "wilayaCode": "18",
    "commune": "Jijel",
    "name": "Hub Jijel",
    "nameAr": "مكتب جيجل",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213657254490",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.80259926733944%2C5.747808107339046"
  },
  {
    "id": 110,
    "wilayaCode": "18",
    "commune": "Taher",
    "name": "Hub Taher",
    "nameAr": "مكتب الطاهير",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770367618 / +213670423204",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.77331682496121%2C5.895157954270913"
  },
  {
    "id": 111,
    "wilayaCode": "19",
    "commune": "El Eulma",
    "name": "Hub El Eulma",
    "nameAr": "مكتب العلمة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770788097 / +213770339975",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.15595422432587%2C5.667958736304983"
  },
  {
    "id": 112,
    "wilayaCode": "19",
    "commune": "Setif",
    "name": "Hub Setif",
    "nameAr": "مكتب سطيف",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770788097 / +213549664174",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.18977010299269%2C5.438302619075014"
  },
  {
    "id": 113,
    "wilayaCode": "20",
    "commune": "Saida",
    "name": "Hub Saida",
    "nameAr": "مكتب سعيدة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213795271265 / +213770808791",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=34.850979856620015%2C0.15529023615236784"
  },
  {
    "id": 114,
    "wilayaCode": "21",
    "commune": "Skikda",
    "name": "Hub Skikda",
    "nameAr": "مكتب سكيكدة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770308809 / +213792435732",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.8682074%2C6.9062148"
  },
  {
    "id": 115,
    "wilayaCode": "22",
    "commune": "Sidi Bel-Abbes",
    "name": "Hub Sidi Belabes",
    "nameAr": "مكتب سيدي بلعباس",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213773981287",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.21847966579593%2C-0.6289223728504557"
  },
  {
    "id": 116,
    "wilayaCode": "23",
    "commune": "Annaba",
    "name": "Hub Annaba",
    "nameAr": "مكتب عنابة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770350790 / +213796369689",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.902177069503644%2C7.76665854442571"
  },
  {
    "id": 117,
    "wilayaCode": "23",
    "commune": "El Bouni",
    "name": "Hub El Bouni",
    "nameAr": "مكتب البوني",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770350790 / +213796369689",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.856175192442144%2C7.749321231374788"
  },
  {
    "id": 118,
    "wilayaCode": "24",
    "commune": "Guelma",
    "name": "Hub Guelma",
    "nameAr": "مكتب قالمة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213791482266 / +213791616769",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.46373966395155%2C7.436880953976082"
  },
  {
    "id": 153,
    "wilayaCode": "25",
    "commune": "Constantine",
    "name": "Hub Constantine",
    "nameAr": "مكتب قسنطينة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770777159 / +213770545305",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.31349540107195%2C6.622879267785798"
  },
  {
    "id": 154,
    "wilayaCode": "25",
    "commune": "Constantine",
    "name": "Hub Belle vue",
    "nameAr": "مكتب المنظر الجميل",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770777159 / +213770796022",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.35163722704999%2C6.60601357469576"
  },
  {
    "id": 155,
    "wilayaCode": "25",
    "commune": "Constantine",
    "name": "Hub Zouaghi",
    "nameAr": "مكتب زواغي",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770777159 / +213770545305",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.31349540107195%2C6.622879267785798"
  },
  {
    "id": 156,
    "wilayaCode": "25",
    "commune": "Constantine",
    "name": "Hub Nouvelle Ville",
    "nameAr": "مكتب المدينة الجديدة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770777159",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.2653051270532%2C6.592828846422557"
  },
  {
    "id": 157,
    "wilayaCode": "26",
    "commune": "Medea",
    "name": "Hub Médéa",
    "nameAr": "مكتب المدية",
    "type": "bureau",
    "pickup": true,
    "phone": "+213779460270 / +213781279619",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.274480845589%2C2.760825061544621"
  },
  {
    "id": 158,
    "wilayaCode": "27",
    "commune": "Mostaganem",
    "name": "Hub Mostaganem",
    "nameAr": "مكتب مستغانم",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213670269210 / +213676730794",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.93197904307287%2C0.0828217319719249"
  },
  {
    "id": 159,
    "wilayaCode": "28",
    "commune": "Bou Saada",
    "name": "Hub Bou Saada",
    "nameAr": "مكتب بوسعادة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770297855 / +213770191146",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.20800123161985%2C4.179370287977081"
  },
  {
    "id": 160,
    "wilayaCode": "28",
    "commune": "M'sila",
    "name": "Hub M'sila",
    "nameAr": "مكتب مسيلة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770641663 / +213770824131",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.719337579681934%2C4.525509355879024"
  },
  {
    "id": 161,
    "wilayaCode": "29",
    "commune": "Mascara",
    "name": "Hub Mascara",
    "nameAr": "مكتب معسكر",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213555266640 / +213772032302",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.40104272093468%2C0.13785528295579663"
  },
  {
    "id": 162,
    "wilayaCode": "30",
    "commune": "Hassi Messaoud",
    "name": "Hub Hassi Messaoud",
    "nameAr": "مكتب حاسي مسعود",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770558888",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=31.70327180567284%2C6.067806358979768"
  },
  {
    "id": 163,
    "wilayaCode": "30",
    "commune": "Ouargla",
    "name": "Hub Ouargla",
    "nameAr": "مكتب ورقلة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770612103",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=31.95787203568145%2C5.3233056180318625"
  },
  {
    "id": 164,
    "wilayaCode": "31",
    "commune": "Oran",
    "name": "Hub El Morchid",
    "nameAr": "مكتب المرشد",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770395200 / +213770184290",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.708936447497415%2C-0.5918772328422617"
  },
  {
    "id": 165,
    "wilayaCode": "31",
    "commune": "Oran",
    "name": "Hub Maraval",
    "nameAr": "مكتب مارافال",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770169659",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.66702766289001%2C-0.6467976390092179"
  },
  {
    "id": 166,
    "wilayaCode": "31",
    "commune": "Oran",
    "name": "Hub Canastel",
    "nameAr": "مكتب كاناستال",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770601317",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.735570227411166%2C-0.568970686847845"
  },
  {
    "id": 167,
    "wilayaCode": "32",
    "commune": "El Bayadh",
    "name": "Hub El Bayadh",
    "nameAr": "مكتب البيض",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770229632 / +213773038176",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.671415610069076%2C1.0240732550603318"
  },
  {
    "id": 168,
    "wilayaCode": "34",
    "commune": "B. B. Arreridj",
    "name": "Hub Bordj Bouareridj",
    "nameAr": "مكتب برج بوعريريج",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770709166 / +213770272317",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.0685845%2C4.7501894"
  },
  {
    "id": 169,
    "wilayaCode": "35",
    "commune": "Bordj Menaiel",
    "name": "Hub Bordj Menaiel",
    "nameAr": "مكتب برج منايل",
    "type": "bureau",
    "pickup": true,
    "phone": "+213775067289 / +213553161789",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.74521389516359%2C3.7261467266917068"
  },
  {
    "id": 170,
    "wilayaCode": "35",
    "commune": "Boumerdes",
    "name": "Hub Boumerdes",
    "nameAr": "مكتب بومرداس",
    "type": "bureau",
    "pickup": true,
    "phone": "+213773749899 / +213783395668",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.76448607626429%2C3.464014463369374"
  },
  {
    "id": 171,
    "wilayaCode": "35",
    "commune": "Dellys",
    "name": "Hub Dellys",
    "nameAr": "مكتب دلس",
    "type": "bureau",
    "pickup": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hub%20Dellys%20Dellys%20Boumerd%C3%A8s%20Algerie"
  },
  {
    "id": 172,
    "wilayaCode": "36",
    "commune": "El Tarf",
    "name": "Hub El Tarf",
    "nameAr": "مكتب الطارف",
    "type": "centre_de_tri",
    "pickup": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hub%20El%20Tarf%20El%20Tarf%20El%20Tarf%20Algerie"
  },
  {
    "id": 173,
    "wilayaCode": "38",
    "commune": "Tissemsilt",
    "name": "Hub Tissemsilt",
    "nameAr": "مكتب تيسمسيلت",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770798060 / +213770798051",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.605838156782596%2C1.802060382792901"
  },
  {
    "id": 174,
    "wilayaCode": "39",
    "commune": "El-Oued",
    "name": "Hub El Oued",
    "nameAr": "مكتب الوادي",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213791699902 / +213660977078",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.37059072498424%2C6.85179993388489"
  },
  {
    "id": 175,
    "wilayaCode": "40",
    "commune": "Khenchela",
    "name": "Hub Khenchela",
    "nameAr": "مكتب خنشلة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213560622325 / +213657794084",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.41467753864419%2C7.138989951228513"
  },
  {
    "id": 176,
    "wilayaCode": "41",
    "commune": "Souk Ahras",
    "name": "Hub Souk Ahras",
    "nameAr": "مكتب سوق أهراس",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213792270661 / +213795949808",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.286292933272705%2C7.940927493412172"
  },
  {
    "id": 177,
    "wilayaCode": "42",
    "commune": "Kolea",
    "name": "Hub Kolea",
    "nameAr": "مكتب القليعة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213551200459 / +213551200546",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.6425696%2C2.7714035"
  },
  {
    "id": 178,
    "wilayaCode": "42",
    "commune": "Tipaza",
    "name": "Hub Tipaza",
    "nameAr": "مكتب تيبازة",
    "type": "bureau",
    "pickup": true,
    "phone": "+213770420724 / +213770200460",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.588721562684825%2C2.466248760235499"
  },
  {
    "id": 179,
    "wilayaCode": "43",
    "commune": "Mila",
    "name": "Hub Mila",
    "nameAr": "مكتب ميلة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213657224773 / +213659525382",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.44518200833835%2C6.261607130127263"
  },
  {
    "id": 180,
    "wilayaCode": "44",
    "commune": "Ain-Defla",
    "name": "Hub Ain Defla",
    "nameAr": "مكتب عين الدفلة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770994268 / +213770994579",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=36.26154444600891%2C1.9771961916714313"
  },
  {
    "id": 181,
    "wilayaCode": "45",
    "commune": "Mecheria",
    "name": "Hub Naama",
    "nameAr": "مكتب النعامة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213699296040 / +213659269347",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.5445355337278%2C-0.273300533655132"
  },
  {
    "id": 182,
    "wilayaCode": "46",
    "commune": "Ain Temouchent",
    "name": "Hub Ain Temouchent",
    "nameAr": "مكتب عين تموشنت",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770766682 / +213770548878",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.306488196997066%2C-1.1488213080119072"
  },
  {
    "id": 183,
    "wilayaCode": "47",
    "commune": "Ghardaia",
    "name": "Hub Ghardaia",
    "nameAr": "مكتب غرداية",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770505018 / +213774728101",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=32.49188444544227%2C3.682936312203232"
  },
  {
    "id": 184,
    "wilayaCode": "48",
    "commune": "Relizane",
    "name": "Hub Relizane",
    "nameAr": "مكتب غيليزان",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770964017 / +213770964059",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.7463074816379%2C0.5602071448875147"
  },
  {
    "id": 185,
    "wilayaCode": "49",
    "commune": "Timimoun",
    "name": "Hub Timimoune",
    "nameAr": "مكتب تيميمون",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213658504936",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=29.271336671310873%2C0.23736564821789768"
  },
  {
    "id": 186,
    "wilayaCode": "51",
    "commune": "Ouled Djellal",
    "name": "Hub Ouled Djellal",
    "nameAr": "مكتب أولاد جلال",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770764905 / +213770016308",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=34.42362227782358%2C5.065362937567569"
  },
  {
    "id": 187,
    "wilayaCode": "52",
    "commune": "Beni-Abbes",
    "name": "Hub Beni Abbes",
    "nameAr": "مكتب بني عباس",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213662566702",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=30.13386085952071%2C-2.1597303011012885"
  },
  {
    "id": 188,
    "wilayaCode": "53",
    "commune": "Ain Salah",
    "name": "Hub In Salah",
    "nameAr": "مكتب عين صالح",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213770994803",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=27.199995316814995%2C2.4806257321418816"
  },
  {
    "id": 189,
    "wilayaCode": "54",
    "commune": "In Guezzam",
    "name": "Hub In Guezzam",
    "nameAr": "مكتب عين قزام",
    "type": "bureau",
    "pickup": false,
    "phone": "+213770994606",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=19.576488174879934%2C5.7701562867083265"
  },
  {
    "id": 190,
    "wilayaCode": "55",
    "commune": "Touggourt",
    "name": "Hub Touggourt",
    "nameAr": "مكتب تقرت",
    "type": "centre_de_tri",
    "pickup": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hub%20Touggourt%20Touggourt%20Touggourt%20Algerie"
  },
  {
    "id": 191,
    "wilayaCode": "57",
    "commune": "Djamaa",
    "name": "Hub El Meghaier",
    "nameAr": "مكتب المغير",
    "type": "bureau",
    "pickup": false,
    "phone": "+213783070809",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.952156836088136%2C5.9164171452020895"
  },
  {
    "id": 192,
    "wilayaCode": "58",
    "commune": "El Meniaa",
    "name": "Hub Menea",
    "nameAr": "مكتب المنيعة",
    "type": "centre_de_tri",
    "pickup": true,
    "phone": "+213652778396 / +213652778369",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=30.582997975458284%2C2.881272365914312"
  }
];

const DESKS_BY_WILAYA = new Map<string, ZrDesk[]>();
for (const desk of ZR_DESKS) {
  const list = DESKS_BY_WILAYA.get(desk.wilayaCode) ?? [];
  list.push(desk);
  DESKS_BY_WILAYA.set(desk.wilayaCode, list);
}

export function getDesksByWilaya(wilayaCode: string): ZrDesk[] {
  return DESKS_BY_WILAYA.get(wilayaCode.padStart(2, "0")) ?? [];
}

export function getPickupDesksCount(wilayaCode: string): number {
  return getDesksByWilaya(wilayaCode).filter((d) => d.pickup).length;
}
