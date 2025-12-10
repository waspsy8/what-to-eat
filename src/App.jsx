import React, { useState, useRef, useEffect } from 'react';
import { ChefHat, ArrowLeft, UtensilsCrossed, ExternalLink, Sparkles, Flame, Leaf, Globe, Copy, Check, RefreshCw } from 'lucide-react';

// ==========================================
// 1. 庞大的菜谱数据库
// ==========================================
const menuData = {
  chinese: {
    yue: [
      "香菇蒸滑鸡", "冬菇蒸肉饼", "咸鱼蒸肉饼", "梅菜蒸肉饼", "豉汁蒸排骨", "蒜蓉蒸排骨", "陈皮蒸牛肉丸", "滑蛋炒牛肉", 
      "韭黄炒滑蛋", "苦瓜炒蛋", "虾仁炒蛋", "洋葱炒猪扒", "彩椒炒鱿鱼", "凉瓜炒牛肉", "菜心炒肉片", "荷兰豆炒腊肠", 
      "西兰花炒鲜鱿", "蒜蓉炒菜心", "蚝油生菜", "腐乳炒通菜", "上汤娃娃菜", "蒜蓉粉丝蒸丝瓜", "肉末蒸豆腐", "葱油淋鸡", 
      "白灼虾", "姜葱炒花蟹（快手版）", "清蒸鲈鱼", "豉油皇煎虾", "煎封仓鱼", "番茄煮红衫鱼", "萝卜牛腩煲（高压锅版）", 
      "支竹焖羊肉", "咸蛋黄酿节瓜", "鱼香茄子煲（粤式）", "豆腐火腩煲", "粟米羹", "番茄薯仔猪骨汤", "芫荽皮蛋鱼片汤", 
      "紫菜蛋花汤", "节瓜咸蛋瘦肉汤", "丝瓜肉片汤", "冬瓜薏米骨头汤", "腊味煲仔饭", "扬州炒饭", "干炒牛河", 
      "皮蛋瘦肉粥", "豉油皇炒面", "蒸水蛋", "盐水菜心", "白灼芥兰"
    ],
    xiang: [
      "辣椒炒肉", "农家一碗香（荷包蛋炒肉）", "酸豆角炒肉末", "剁椒蒸鱼头（超市买剁椒）", "小炒黄牛肉", "大蒜叶炒腊肉", 
      "萝卜干炒腊肉", "芹菜炒香干", "尖椒炒肥肠（买半成品）", "青椒炒拆骨肉", "外婆菜炒蛋", "韭菜炒河虾", "干锅花菜", 
      "手撕包菜", "酸辣土豆丝", "红烧肉（家常版）", "虎皮青椒", "擂辣椒皮蛋", "剁椒蒸芋头", "剁椒蒸金针菇", "酱椒蒸排骨", 
      "肉末蒸蛋", "双色鱼头", "干煸四季豆", "酸辣鸡杂", "爆炒腰花", "孜然牛肉", "青椒焖荷包蛋", "黄瓜皮炒肉", "香干回锅肉", 
      "野山椒炒牛肉", "干锅土豆片", "小炒黑山羊", "茄子煲", "口味花甲", "蒜蓉罗氏虾", "丝瓜煮荷包蛋", "紫苏煎黄瓜", 
      "皮蛋苋菜汤", "墨鱼炖肉饼", "黄豆焖猪脚", "红烧冬瓜", "香辣煎豆腐", "韭菜炒猪血", "酸菜炒肉丝", "干豆角蒸肉", 
      "白辣椒炒肉", "葱油粑粑（半成品）", "酱油炒饭", "剁椒拌面"
    ],
    chuan: [
      "回锅肉", "麻婆豆腐", "鱼香肉丝", "宫保鸡丁（家常版）", "水煮肉片", "蒜苗炒肉", "青椒肉丝", "烂肉豇豆", "肉末茄子", 
      "干煸四季豆", "酸辣土豆丝", "炝炒圆白菜", "西红柿炒鸡蛋（川式加葱糖）", "蒜泥白肉", "口水鸡", "凉拌三丝", "凉拌黄瓜", 
      "凉拌折耳根", "烧椒皮蛋", "红油猪耳（买熟食凉拌）", "粉蒸肉（买蒸肉粉）", "粉蒸排骨", "芋儿烧鸡", "红烧排骨", 
      "啤酒鸭", "泡椒鸡杂", "泡椒肉丝", "火爆肥肠", "肝腰合炒", "仔姜鸭", "魔芋烧鸭", "冬瓜圆子汤", "番茄圆子汤", 
      "酸萝卜老鸭汤", "酥肉豌豆汤（买现成酥肉）", "连山回锅肉", "盐煎肉", "大蒜烧肚条", "家常豆腐", "干烧鱼", "豆瓣鱼", 
      "酸菜粉丝汤", "洗澡泡菜", "四川凉面", "担担面", "红油抄手", "清汤抄手", "豌杂面", "蛋烘糕（平底锅版）", "红糖冰粉"
    ],
    min: [
      "海蛎煎", "海蛎豆腐汤", "花蛤豆腐汤", "蛏子丝瓜汤", "葱油蛏子", "白灼虾", "白灼小管（鱿鱼）", "酱油水煮鱼", 
      "家常红烧鱼", "干煎带鱼", "荔枝肉（家常糖醋版）", "红糟肉", "红糟炒肠头", "糟菜炒粉干", "南煎肝", "爆炒双脆（家常版）", 
      "五香卷（买半成品炸）", "香油焖豆腐", "紫菜海蛎煲", "萝卜焖饭", "咸饭", "红鲟蒸糯米饭", "兴化炒米粉", "炒白粿", 
      "炒面线", "螃蟹冬粉煲", "大白菜炖豆腐", "花菜炒肉片", "西芹炒鲜鱿", "椒盐皮皮虾", "清蒸大黄鱼", "红烧鳗鱼", 
      "当归牛肉汤", "苦瓜排骨汤", "玉米排骨汤", "花生猪尾汤", "墨鱼干炖排骨", "茶树菇老鸭汤", "凉拌海蜇皮", 
      "凉拌鱼皮", "蒜泥血蛤", "炒红苋菜", "虾皮炒蛋", "菜脯蛋", "红糖糯米饭", "芋头焖排骨", "肉末蒸蛋", 
      "线面汤（太平面）", "花生汤（高压锅版）", "马蹄爽"
    ]
  },
  western: {
    french: [
      "法式咸派（Quiche）", "红酒炖牛肉（高压锅版）", "煎鸭胸", "普罗旺斯炖菜", "洋葱汤", "法式煎牛排（配薯条）", 
      "焗土豆（Gratin）", "库克先生三明治", "法式吐司", "金枪鱼尼斯沙拉", "白汁炖小牛肉", "法式煎鱼（默尼耶）", 
      "火腿苦菊沙拉", "番茄肉酱千层茄子", "法式炒蛋", "香煎扇贝", "红酒烩鸡", "法式杂烩汤（Pot-au-feu）", 
      "奶酪火锅（简易版）", "法式薄饼（可咸可甜）", "荞麦可丽饼", "土豆泥肉饼（Hachis Parmentier）", "白酒煮青口贝", 
      "法式焗蜗牛（买半成品烤）", "油封鸭腿（买成品煎）", "里昂沙拉", "香煎鹅肝（偶尔奢侈）", "法式烤鸡", "黄油煎龙利鱼", 
      "培根卷四季豆", "法式烩扁豆", "奶油蘑菇汤", "南瓜浓汤", "法式长棍面包三明治", "苹果挞（简易版）", "巧克力慕斯", 
      "焦糖布丁", "玛德琳蛋糕", "舒芙蕾（家常版）", "黄油饼干", "塔塔酱拌生牛肉（需生食级）", "法式乡村肉酱", 
      "蔬菜浓汤", "番茄罗勒塔", "第戎芥末鸡", "法式焗洋葱", "柠檬塔", "黄油煎芦笋", "法式白炖鸡", "红酒煮梨"
    ],
    italian: [
      "番茄肉酱面（Bolognese）", "奶油培根面（Carbonara）", "蒜油辣椒面", "千层赫", "海鲜烩饭", "蘑菇烩饭", 
      "玛格丽特披萨（家常烤箱版）", "意式烤面包（Bruschetta）", "番茄水牛芝士沙拉（Caprese）", "提拉米苏", 
      "意式奶冻（Panna Cotta）", "米兰炸猪排", "帕尔马火腿蜜瓜", "意式蔬菜汤（Minestrone）", "烤鸡肉意面", 
      "香蒜青酱面", "意式肉丸", "意式饺子（Ravioli，买现成）", "土豆面疙瘩（Gnocchi）", "焗通心粉", 
      "意式烘蛋（Frittata）", "意式香肠", "红酒炖小牛膝（Ossobuco）", "西西里烩茄子", "金枪鱼意面", "意式烤鱼", 
      "香醋汁沙拉", "炸鱿鱼圈", "意式三明治（Panini）", "佛卡夏面包", "意式香煎鸡胸", "黑醋煎牛排", 
      "那不勒斯茄子塔", "奶油蘑菇宽面", "烟花女意面（酸豆橄榄）", "蛤蜊意面", "墨鱼汁面", "意式咖啡（Espresso）", 
      "阿芙佳朵", "意式脆饼", "意式炸饭团", "生牛肉薄片（Carpaccio）", "意式海鲜汤", "意式千层酥", "罗马烤猪肉", 
      "意式柠檬鸡", "松露油薯条", "意式火腿拼盘", "罗勒烤番茄", "意式家常炖豆"
    ],
    british: [
      "英式大早餐（全餐）", "炸鱼薯条（烤箱版）", "牧羊人派（羊肉馅）", "农舍派（牛肉馅）", "香肠配土豆泥", 
      "蛤蟆在洞（香肠约克郡布丁）", "周日烤牛肉", "烤整鸡", "约克郡布丁", "惠灵顿牛肉卷（简易酥皮版）", "康沃尔肉馅饼", 
      "苏格兰蛋", "烤带皮土豆（Jacket Potato）", "茄汁焗豆配吐司", "威尔士芝士吐司", "花菜奶酪焗", "英式炖牛肉", 
      "兰开夏羊肉锅", "英式炸猪肉派", "黑布丁", "苹果奶酥（Crumble）", "面包黄油布丁", "太妃糖布丁", 
      "维多利亚海绵蛋糕", "英式松饼（Scone）", "加冕鸡（咖喱鸡肉沙拉）", "英式咖喱鸡（Tikka Masala）", 
      "煎培根三明治", "炸薯条三明治（Chip Butty）", "咸牛肉三明治", "英式下午茶三明治", "皮卡利利酱菜", 
      "肉汁（Gravy）", "青豆泥", "烤胡萝卜", "牛排腰子派（简易版）", "英式杂鱼派", "炖羊肉", "香煎配菜香肠", 
      "英式芥末猪排", "英式煎蛋", "燕麦粥", "黄油酥饼", "圣诞布丁（买现成）", "百果馅饼", "英式查佛蛋糕（Trifle）", 
      "伊顿麦斯", "英式煎鱼饼", "黄油烤玉米", "烤防风草"
    ],
    american: [
      "美式牛肉汉堡", "芝士汉堡", "热狗", "美式烤排骨", "水牛城辣鸡翅", "炸鸡", "美式肉卷（Meatloaf）", 
      "芝士通心粉（Mac & Cheese）", "考伯沙拉", "凯撒沙拉", "华尔道夫沙拉", "鲁本三明治", "金枪鱼融化三明治", 
      "烤芝士三明治", "培根生菜番茄三明治（BLT）", "费城牛肉芝士三明治", "辣肉酱（Chili）", "美式蛤蜊浓汤", 
      "玉米面包", "什锦饭（Jambalaya）", "秋葵浓汤（Gumbo）", "炸牛排", "美式松饼（Pancakes）", "华夫饼", 
      "美式炒蛋", "班尼迪克蛋", "薯饼", "贝果配奶油芝士", "花生酱果酱三明治", "美式牛排", "烤土豆皮", 
      "凉拌卷心菜（Coleslaw）", "土豆沙拉", "魔鬼蛋", "塔特薯球", "芝士肉酱薯条", "墨西哥卷饼（美式家常版）", 
      "法希塔烤肉（Fajita）", "玉米片（Nachos）", "牛肉大杂烩（Sloppy Joes）", "金枪鱼煲", "鸡肉派", 
      "比司吉配肉汁", "布朗尼", "巧克力曲奇", "苹果派", "芝士蛋糕", "南瓜派", "碧根果派", "棉花糖夹心饼干（S'mores）"
    ]
  },
  diet: [
    "凉拌鸡丝", "蒜泥白肉（精瘦版）", "清蒸鲈鱼", "白灼基围虾", "西芹炒牛肉（少油）", "西兰花炒虾仁", "芦笋炒口蘑", 
    "冬瓜薏米瘦肉汤", "鲫鱼豆腐汤", "凉拌三丝", "菠菜陈醋花生", "韭菜炒河虾", "剁椒蒸鸡腿（去皮）", "番茄金针菇肥牛汤", 
    "虾仁蒸蛋", "蛤蜊蒸蛋", "蒜蓉粉丝蒸娃娃菜", "凉拌木耳", "蚝油生菜", "苦瓜炒蛋", "黑胡椒煎鸡胸肉", "金枪鱼沙拉", 
    "烟熏三文鱼配牛油果", "藜麦鸡肉碗", "全麦三明治", "美式炒蛋", "煎牛排", "开放式吐司", "荞麦面", "烤南瓜沙拉", 
    "煎龙利鱼柳", "盐烤青花鱼", "刺身拼盘", "蟹柳滑蛋", "希腊酸奶碗", "墨西哥卷饼", "烤杂蔬", "北非蛋", "越南春卷", 
    "蔬菜烘蛋", "欧包（全麦）", "蒸红薯/紫薯", "水煮甜玉米", "燕麦粥", "魔芋结红烧肉", "菜花饭", "豆腐皮卷肉", 
    "关东煮（萝卜/魔芋/昆布）", "豆浆火锅", "大拌菜"
  ],
  indulgent: [
    "韩式炸鸡（裹酱）", "美式炸鸡桶", "日式炸猪排", "天妇罗拼盘", "炸薯条（配芝士酱）", "炸洋葱圈", "炸鸡翅", "炸鱿鱼须", 
    "盐酥鸡", "油条", "炸春卷", "炸鲜奶", "脆皮五花肉", "锅包肉", "糖醋里脊", "炸各种串串", "炸腐竹", "炸蛋", "炸薯片", 
    "麦乐鸡", "加倍芝士披萨", "牛肉汉堡", "肉酱千层意面", "奶油培根意面", "焗饭（芝士海鲜/鸡肉）", "韩式火鸡面（加蛋加芝士）", 
    "螺蛳粉（加炸蛋加鸭掌）", "酸辣粉", "武汉热干面", "红烧牛肉面（半筋半肉）", "炒方便面", "蛋包饭（咖喱浇汁）", 
    "黄油楠（配咖喱）", "肉夹馍（肥瘦）", "灌汤包", "生煎包", "锅贴", "炒河粉", "土豆泥（KFC风味）", "日式拉面（浓汤叉烧）", 
    "重庆火锅（牛油锅底）", "麻辣香锅", "串串香", "烤羊肉串", "烤五花肉", "烤鱼（万州风味）", "小龙虾（十三香/麻辣）", 
    "红烧肉", "梅菜扣肉", "东坡肘子", "酱大骨", "卤猪蹄", "肥肠煲", "水煮牛肉（重油）", "酸汤鱼", "毛血旺", "冒菜", 
    "烤鸭（带皮吃）", "咖喱牛腩", "煎牛排（肉眼/西冷带肥边）", "珍珠奶茶（全糖/奶盖）", "黑糖鲜奶", "冰可乐", 
    "冰激凌（圣代）", "巧克力布朗尼", "芝士蛋糕", "提拉米苏", "甜甜圈", "蛋挞", "奶油泡芙", "班戟（榴莲/芒果）", 
    "红糖糍粑", "芋圆甜汤", "杨枝甘露", "可丽饼（奶油草莓）", "华夫饼（配糖浆）", "松饼（Pancake）", 
    "熔岩巧克力蛋糕", "曲奇饼干", "马卡龙"
  ]
};

const App = () => {
  // 状态管理
  const [view, setView] = useState('home');
  const [selectedList, setSelectedList] = useState([]); 
  const [currentCategoryName, setCurrentCategoryName] = useState(''); 
  const [finalDish, setFinalDish] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);
  const [displayDish, setDisplayDish] = useState(''); 
  const [toast, setToast] = useState({ show: false, message: '' });
  const spinInterval = useRef(null);

  // ----------------------------------------------------
  // 核心逻辑函数
  // ----------------------------------------------------

  const getAllDishes = () => {
    let all = [];
    Object.values(menuData.chinese).forEach(arr => all = [...all, ...arr]);
    Object.values(menuData.western).forEach(arr => all = [...all, ...arr]);
    all = [...all, ...menuData.diet, ...menuData.indulgent];
    return all;
  };

  const startRandomize = (list, categoryName) => {
    if (list.length === 0) return;
    
    setSelectedList(list);
    if (categoryName) {
      setCurrentCategoryName(categoryName);
    }
    
    setIsSpinning(true);
    setView('result');
    
    let count = 0;
    const maxSpins = 25; 
    const speed = 80;

    if (spinInterval.current) clearInterval(spinInterval.current);

    spinInterval.current = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * list.length);
      setDisplayDish(list[randomIdx]);
      count++;

      if (count >= maxSpins) {
        clearInterval(spinInterval.current);
        const finalRandomIdx = Math.floor(Math.random() * list.length);
        const result = list[finalRandomIdx];
        setFinalDish(result);
        setDisplayDish(result);
        setIsSpinning(false);
      }
    }, speed);
  };

  const handleGenerateTutorial = async () => {
    if (!finalDish) return;
    const textToCopy = `${finalDish}图文教程`;
    
    try {
      await navigator.clipboard.writeText(textToCopy);
      showToast(`已复制"${textToCopy}"，请在豆包粘贴！`);
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = textToCopy;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        showToast(`已复制"${textToCopy}"，请在豆包粘贴！`);
      } catch (e) {
        showToast("自动复制失败，请手动输入");
      }
      document.body.removeChild(textArea);
    }

    setTimeout(() => {
      window.open('https://www.doubao.com/chat/', '_blank');
    }, 800);
  };

  const showToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: '' }), 3500);
  };

  // ----------------------------------------------------
  // 视图组件
  // ----------------------------------------------------

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in-up">
      <div className="bg-orange-100 p-6 rounded-full mb-6 shadow-inner">
        <ChefHat className="w-20 h-20 text-orange-600" />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">
        上天决定吃点啥
      </h1>
      <p className="text-slate-500 mb-12 text-lg max-w-xs text-center">
        别再纠结了，把命运交给随机数，让上天来安排你的胃。
      </p>
      <button 
        onClick={() => setView('category')}
        className="px-10 py-5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xl font-bold rounded-2xl shadow-xl hover:shadow-orange-200 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-3"
      >
        <Sparkles className="w-6 h-6" />
        上天决定做点啥
      </button>
    </div>
  );

  const renderCategorySelect = () => (
    <div className="w-full max-w-md animate-fade-in-right">
      <div className="flex items-center mb-8">
        <button onClick={() => setView('home')} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-slate-600" />
        </button>
        <h2 className="text-2xl font-bold text-slate-800 ml-2">你想吃什么菜系？</h2>
      </div>

      <div className="grid gap-4">
        <CategoryButton 
          icon={<UtensilsCrossed className="w-6 h-6 text-red-500" />}
          title="中餐" 
          desc="八大菜系，博大精深"
          onClick={() => setView('chinese-sub')}
          color="bg-red-50 hover:border-red-300"
        />
        <CategoryButton 
          icon={<Globe className="w-6 h-6 text-blue-500" />}
          title="西餐" 
          desc="浪漫情调，异域风味"
          onClick={() => setView('western-sub')}
          color="bg-blue-50 hover:border-blue-300"
        />
        <CategoryButton 
          icon={<Leaf className="w-6 h-6 text-green-500" />}
          title="减脂餐" 
          desc="轻食低卡，健康享瘦"
          onClick={() => startRandomize(menuData.diet, '减脂餐')}
          color="bg-green-50 hover:border-green-300"
        />
        <CategoryButton 
          icon={<Flame className="w-6 h-6 text-purple-500" />}
          title="放纵餐" 
          desc="热量炸弹，快乐源泉"
          onClick={() => startRandomize(menuData.indulgent, '放纵餐')}
          color="bg-purple-50 hover:border-purple-300"
        />
        <CategoryButton 
          icon={<Sparkles className="w-6 h-6 text-yellow-600" />}
          title="上天决定" 
          desc="不管了，啥都行，听天由命"
          onClick={() => startRandomize(getAllDishes(), '上天决定')}
          color="bg-yellow-50 hover:border-yellow-300 border-2 border-dashed border-yellow-200"
          isSpecial
        />
      </div>
    </div>
  );

  const renderChineseSub = () => (
    <div className="w-full max-w-md animate-fade-in-right">
      <HeaderBack title="选择中餐菜系" onBack={() => setView('category')} />
      <div className="grid grid-cols-2 gap-4">
        <SubCategoryCard title="粤菜" desc="鲜嫩滑爽" onClick={() => startRandomize(menuData.chinese.yue, '粤菜')} />
        <SubCategoryCard title="湘菜" desc="香辣过瘾" onClick={() => startRandomize(menuData.chinese.xiang, '湘菜')} />
        <SubCategoryCard title="川菜" desc="麻辣鲜香" onClick={() => startRandomize(menuData.chinese.chuan, '川菜')} />
        <SubCategoryCard title="闽菜" desc="汤鲜味美" onClick={() => startRandomize(menuData.chinese.min, '闽菜')} />
      </div>
    </div>
  );

  const renderWesternSub = () => (
    <div className="w-full max-w-md animate-fade-in-right">
      <HeaderBack title="选择西餐菜系" onBack={() => setView('category')} />
      <div className="grid grid-cols-2 gap-4">
        <SubCategoryCard title="法餐" desc="精致浪漫" onClick={() => startRandomize(menuData.western.french, '法餐')} />
        <SubCategoryCard title="意餐" desc="地中海风情" onClick={() => startRandomize(menuData.western.italian, '意餐')} />
        <SubCategoryCard title="英餐" desc="丰盛传统" onClick={() => startRandomize(menuData.western.british, '英餐')} />
        <SubCategoryCard title="美餐" desc="快捷满足" onClick={() => startRandomize(menuData.western.american, '美餐')} />
      </div>
    </div>
  );

  const renderResult = () => (
    <div className="w-full max-w-md flex flex-col items-center animate-zoom-in relative z-10">
      <div className="w-full text-center mb-8">
         <h2 className="text-xl text-slate-500 mb-2">上天为你决定，今天吃：</h2>
         <div className="h-40 bg-white rounded-3xl shadow-xl border-4 border-orange-100 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-orange-50 opacity-50 patterned-bg"></div>
            <span className={`text-4xl md:text-5xl font-black text-slate-800 z-10 transition-all ${isSpinning ? 'blur-sm scale-95' : 'scale-100'}`}>
              {displayDish}
            </span>
         </div>
      </div>

      {!isSpinning && (
        <div className="w-full space-y-4 animate-fade-in-up delay-100">
          <button 
            onClick={handleGenerateTutorial}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <span className="text-lg font-bold">生成"{finalDish}"图文教程</span>
            <ExternalLink className="w-5 h-5 opacity-80 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="text-center text-xs text-slate-400 px-4">
              点击将自动复制指令并跳转至 Doubao AI
          </div>

          <button 
            onClick={() => startRandomize(selectedList)}
            className="w-full py-3 bg-white border-2 border-orange-300 text-orange-600 rounded-xl font-bold hover:bg-orange-50 active:bg-orange-100 transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            不满意？换一道菜
          </button>

          <div className="flex gap-3 pt-2">
             <button 
               onClick={() => setView('home')} 
               className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-700 font-medium transition-colors"
             >
               返回首页
             </button>
             <button 
                onClick={() => setView('category')}
               className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-700 font-medium transition-colors"
             >
               换个口味
             </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    // 注意这里，我使用了 bg-orange-50 确保背景是暖橙色
    <div className="min-h-screen bg-orange-50 font-sans text-slate-800 flex flex-col items-center py-10 px-4 relative overflow-hidden">
      
      {/* 巨大的背景文字水印 */}
      {view === 'result' && (
        <div className="fixed bottom-24 left-0 w-full flex justify-center items-end pointer-events-none select-none z-0 overflow-hidden">
          <h1 className="text-[20vw] font-black text-slate-900 opacity-[0.08] leading-none whitespace-nowrap tracking-tighter">
            {currentCategoryName}
          </h1>
        </div>
      )}

      {view === 'home' && renderHome()}
      {view === 'category' && renderCategorySelect()}
      {view === 'chinese-sub' && renderChineseSub()}
      {view === 'western-sub' && renderWesternSub()}
      {view === 'result' && renderResult()}

      {/* Toast 提示 */}
      <div 
        className={`fixed top-10 left-1/2 -translate-x-1/2 bg-slate-800/90 backdrop-blur-sm text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 transition-all duration-300 z-50 whitespace-nowrap
        ${toast.show ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
      >
        <div className="bg-green-500 rounded-full p-1">
          <Check className="w-3 h-3 text-white" />
        </div>
        <span className="font-medium text-sm">{toast.message}</span>
      </div>

      <style>{`
        .patterned-bg {
          background-image: radial-gradient(#FDBA74 1px, transparent 1px);
          background-size: 20px 20px;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-right {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes zoom-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in-right { animation: fade-in-right 0.4s ease-out forwards; }
        .animate-zoom-in { animation: zoom-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
};

// 辅助小组件
const CategoryButton = ({ icon, title, desc, onClick, color, isSpecial }) => (
  <button 
    onClick={onClick}
    className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all duration-200 border border-transparent shadow-sm hover:shadow-md active:scale-[0.98] ${color}`}
  >
    <div className={`p-3 rounded-lg bg-white shadow-sm ${isSpecial ? 'bg-gradient-to-br from-yellow-100 to-orange-100' : ''}`}>
      {icon}
    </div>
    <div className="text-left flex-1">
      <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      <p className="text-sm text-slate-500">{desc}</p>
    </div>
    <div className="text-slate-300">
       <ArrowLeft className="w-5 h-5 rotate-180" />
    </div>
  </button>
);

const SubCategoryCard = ({ title, desc, onClick }) => (
  <button 
    onClick={onClick}
    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-orange-200 transition-all flex flex-col items-center justify-center gap-2 aspect-square active:scale-95"
  >
    <h3 className="text-xl font-bold text-slate-800">{title}</h3>
    <span className="text-xs text-slate-400 px-2 py-1 bg-slate-50 rounded-full">{desc}</span>
  </button>
);

const HeaderBack = ({ title, onBack }) => (
  <div className="flex items-center mb-8">
    <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors group">
      <ArrowLeft className="w-6 h-6 text-slate-600 group-hover:-translate-x-1 transition-transform" />
    </button>
    <h2 className="text-2xl font-bold text-slate-800 ml-2">{title}</h2>
  </div>
);

export default App;