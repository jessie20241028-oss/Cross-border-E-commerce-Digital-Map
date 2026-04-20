
export type BeltLevel = 'Mature' | 'Growth' | 'Potential';

export interface IndustrialBelt {
  name: string;
  category: string;
  description: string;
  hotScore: number; // 1-100
  keyProducts: string[];
  level: BeltLevel;
}

export interface ProvinceData {
  id: string;
  name: string;
  belts: IndustrialBelt[];
  description: string;
  ports: string[];
  zones: string[]; // 跨境电商综试区
}

export const provinceData: ProvinceData[] = [
  {
    id: "guangdong",
    name: "广东省",
    description: "全国跨境电商排头兵，产业链极度完善。",
    ports: ["深圳港", "广州港"],
    zones: ["深圳", "广州", "珠海", "东莞"],
    belts: [
      { name: "深圳电子", category: "电子产品", description: "全球电子产品集散地", hotScore: 98, keyProducts: ["手机配件", "智能穿戴", "无人机"], level: "Mature" },
      { name: "佛山家具", category: "家居家装", description: "世界级家具制造中心", hotScore: 92, keyProducts: ["办公家具", "实木家具", "软体沙发"], level: "Mature" },
      { name: "中山灯饰", category: "灯具照明", description: "中国灯饰之都", hotScore: 88, keyProducts: ["LED灯", "装饰灯", "户外照明"], level: "Growth" },
      { name: "广州服装", category: "服装服饰", description: "全国性服装批发与制造中心", hotScore: 95, keyProducts: ["女装", "童装", "内衣"], level: "Mature" },
      { name: "汕头内衣", category: "服装服饰", description: "全球内衣制造重心", hotScore: 85, keyProducts: ["内衣", "家居服"], level: "Growth" }
    ]
  },
  {
    id: "zhejiang",
    name: "浙江省",
    description: "中小企业集聚地，全球最大的小商品中心。",
    ports: ["宁波舟山港"],
    zones: ["杭州", "宁波", "义乌"],
    belts: [
      { name: "义乌小商品", category: "综合", description: "全球最大的小商品市场", hotScore: 99, keyProducts: ["饰品", "玩具", "日用品"], level: "Mature" },
      { name: "永康五金", category: "五金工具", description: "中国五金之都", hotScore: 90, keyProducts: ["电动工具", "滑板车", "炊具"], level: "Mature" },
      { name: "安吉办公椅", category: "家具", description: "全球转椅制造中心", hotScore: 85, keyProducts: ["转椅", "沙发"], level: "Growth" },
      { name: "温州鞋履", category: "鞋履", description: "中国鞋都", hotScore: 91, keyProducts: ["皮鞋", "运动鞋"], level: "Mature" }
    ]
  },
  {
    id: "jiangsu",
    name: "江苏省",
    description: "制造业大省，纺织与家电优势明显。",
    ports: ["太仓港", "连云港"],
    zones: ["南京", "苏州", "无锡"],
    belts: [
      { name: "苏州婚纱", category: "服装服饰", description: "占全国70%以上的市场份额", hotScore: 94, keyProducts: ["婚纱", "礼服"], level: "Mature" },
      { name: "南通家纺", category: "家居家装", description: "全球领先的床上用品中心", hotScore: 93, keyProducts: ["床上用品", "毛巾"], level: "Mature" },
      { name: "常州汽配", category: "汽车零配件", description: "汽配制造基地", hotScore: 87, keyProducts: ["车灯", "内饰"], level: "Growth" }
    ]
  },
  {
    id: "fujian",
    name: "福建省",
    description: "鞋服、运动器材与轻工产品优势巨大。",
    ports: ["厦门港", "福州港"],
    zones: ["厦门", "福州", "泉州"],
    belts: [
      { name: "晋江鞋履", category: "鞋履", description: "世界运动鞋生产中心", hotScore: 96, keyProducts: ["运动鞋", "户外鞋"], level: "Mature" },
      { name: "泉州石狮服装", category: "服装服饰", description: "男装与童装基地", hotScore: 92, keyProducts: ["男装", "夹克"], level: "Mature" },
      { name: "德化陶瓷", category: "家居工艺", description: "中国瓷都", hotScore: 84, keyProducts: ["茶具", "工艺陶瓷"], level: "Growth" }
    ]
  },
  {
    id: "shandong",
    name: "山东省",
    description: "农业装备、发制品及渔具产业领先。",
    ports: ["青岛港", "威海港"],
    zones: ["青岛", "济南", "威海"],
    belts: [
      { name: "威海渔具", category: "户外运动", description: "全球最大的渔具生产基地", hotScore: 95, keyProducts: ["鱼竿", "鱼饵"], level: "Mature" },
      { name: "青岛假发", category: "美容美发", description: "高端真人发制品中心", hotScore: 94, keyProducts: ["假发套", "睫毛"], level: "Mature" },
      { name: "菏泽演出服", category: "服装服饰", description: "汉服与演出服中心", hotScore: 89, keyProducts: ["汉服", "表演服"], level: "Growth" }
    ]
  },
  {
    id: "beijing",
    name: "北京市",
    description: "高端服务与研发中心。",
    ports: ["依托天津港"],
    zones: ["北京"],
    belts: [
      { name: "医疗器械", category: "健康", description: "高端医疗设备研发与生产", hotScore: 85, keyProducts: ["监护仪", "诊断设备"], level: "Growth" }
    ]
  },
  {
    id: "shanghai",
    name: "上海市",
    description: "国际金融与现代物流中心。",
    ports: ["上海港"],
    zones: ["上海"],
    belts: [
      { name: "汽车零配件", category: "汽车相关", description: "国际化汽配供应链中心", hotScore: 88, keyProducts: ["新能源车配件"], level: "Growth" }
    ]
  },
  {
    id: "henan",
    name: "河南省",
    description: "中部物流枢纽，发制品与机械工业发达。",
    ports: ["青岛港(依托)", "郑州航空港"],
    zones: ["郑州", "洛阳"],
    belts: [
      { name: "许昌发制品", category: "美容美发", description: "全球最大的发制品生产基地", hotScore: 92, keyProducts: ["档发", "假发套"], level: "Mature" }
    ]
  },
  {
    id: "hunan",
    name: "湖南省",
    description: "工程机械与陶瓷产业特色明显。",
    ports: ["岳阳港"],
    zones: ["长沙"],
    belts: [
      { name: "醴陵陶瓷", category: "家居工艺", description: "中国陶瓷之都", hotScore: 82, keyProducts: ["日用陶瓷", "工艺瓷"], level: "Growth" }
    ]
  },
  {
    id: "sichuan",
    name: "四川省",
    description: "西南枢纽，女鞋与电子组装基地。",
    ports: ["泸州港"],
    zones: ["成都"],
    belts: [
      { name: "成都女鞋", category: "鞋履", description: "中国女鞋之都", hotScore: 79, keyProducts: ["时装女鞋"], level: "Potential" }
    ]
  }
];
