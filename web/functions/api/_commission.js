/* 委托大厅的静态委托单 + 进度存储。
   文案规则见 DESIGN.md「文案口吻：委托怎么写」：第一人称、像熟人说话、
   最多两句、约束不进台词只放标签（size/colors 在结构字段里）。 */
export const COMMISSIONS = [
  {
    id: 'c01', client: '老渡', role: '顶楼温室管理员', avatar: '渡',
    line: '温室里最后那批花早没了，我老梦见它。能帮我画一株吗？颜色对就行。',
    size: 16, colors: 4, star: 120, pixel: 2, time: '今天',
  },
  {
    id: 'c02', client: '信使', role: '站务', avatar: '信',
    line: '大厅东墙空着一块，挂张站徽吧。别太正经，画得像我一点也行。',
    size: 32, colors: 6, star: 160, pixel: 2, time: '今天',
  },
  {
    id: 'c03', client: '阿潮', role: '维修工', avatar: '潮',
    line: '我的焊机昨天彻底不亮了。它跟我十四年，给我画张像吧。',
    size: 32, colors: 8, star: 140, pixel: 1, time: '昨天',
  },
  {
    id: 'c04', client: '水母族群', role: '站底住户', avatar: '潮',
    line: '我们看不见彼此，只听得见。那首歌，你能画出来吗？',
    size: 16, colors: 6, star: 180, pixel: 3, time: '昨天',
  },
  {
    id: 'c05', client: '小满', role: '跑船的', avatar: '满',
    line: '我跑的那条线从没下过雨。听说雨是一根一根往下掉的，真的假的？',
    size: 16, colors: 4, star: 100, pixel: 1, time: '本周',
  },
  {
    id: 'c06', client: '灶台', role: '食堂掌勺', avatar: '灶',
    line: '打饭窗口上头空着一块。给我画口老汤锅吧，熬了九年，它该有张像。',
    size: 16, colors: 4, star: 90, pixel: 1, time: '今天',
  },
  {
    id: 'c07', client: '豆子', role: '扫地机 · 管理员代笔', avatar: '豆',
    line: '豆子每天绕大厅三十七圈。它想有张自己的像，挂在充电座上面。',
    size: 16, colors: 4, star: 95, pixel: 1, time: '昨天',
  },
  {
    id: 'c08', client: '阿葱', role: '食堂帮厨', avatar: '葱',
    line: '管道缝里那棵葱长疯了，没人管也活得挺好。画下来吧，它也算站里头一份。',
    size: 16, colors: 5, star: 85, pixel: 1, time: '本周',
  },
  {
    id: 'c09', client: '小石头', role: '跟船来的小孩', avatar: '石',
    line: '我没见过雪。爸爸说雪是一粒一粒白的，你能画给我看吗？',
    size: 16, colors: 4, star: 100, pixel: 1, time: '今天',
  },
  {
    id: 'c10', client: '鹤姨', role: '洗衣房', avatar: '鹤',
    line: '我晾了一辈子别人的衣服。这回画件我自己的，就那件红的。',
    size: 16, colors: 6, star: 110, pixel: 1, time: '昨天',
  },
  {
    id: 'c11', client: '小灯', role: '站里最小的住户', avatar: '灯',
    line: '主灯暗的时候我就在窗户上画星星。你画一颗最亮的给我，好不好？',
    size: 16, colors: 4, star: 120, pixel: 2, time: '本周',
  },
  {
    id: 'c12', client: '老钟', role: '电台守夜人', avatar: '钟',
    line: '值夜班我总听见频率里有人哼歌。能把它画出来吗？',
    size: 16, colors: 6, star: 130, pixel: 2, time: '今天',
  },
  {
    id: 'c13', client: '老鲁', role: '锅炉房', avatar: '鲁',
    line: '炉膛里的火我看腻了，站里的小孩却爱看。画一团火挂墙上，让小孩看着玩。',
    size: 32, colors: 5, star: 150, pixel: 1, time: '昨天',
  },
  {
    id: 'c14', client: '老井', role: '修表匠', avatar: '井',
    line: '修了四十年表，手抖了。帮我画一块永远不走的表吧。',
    size: 32, colors: 6, star: 160, pixel: 2, time: '本周',
  },
  {
    id: 'c15', client: '阿眠', role: '站医', avatar: '眠',
    line: '来看病的人都说睡不好。我想在诊室挂幅安静的画，看着就犯困的那种。',
    size: 32, colors: 8, star: 170, pixel: 2, time: '昨天',
  },
  {
    id: 'c16', client: '阿印', role: '印刷舱师傅', avatar: '印',
    line: '拾光号以前印过一整墙的海报，只剩个残角。帮我把它补全吧。',
    size: 32, colors: 8, star: 180, pixel: 2, time: '今天',
  },
  {
    id: 'c17', client: '阿货', role: '货舱管理员', avatar: '货',
    line: '最里面那扇门后头是什么，我也没进去过。画个样子给我挂门口吧。',
    size: 32, colors: 8, star: 190, pixel: 2, time: '本周',
  },
  {
    id: 'c18', client: '阿澈', role: '站内电台', avatar: '澈',
    line: '我每天放歌，听的人都在画室里。帮我画张封面，挂在电台门口。',
    size: 32, colors: 8, star: 200, pixel: 3, time: '本周',
  },
  {
    id: 'c19', client: '周伯', role: '观星窗守夜人', avatar: '周',
    line: '旧航道图我看了半辈子，星河是斜的。帮我画下来，挂在那扇窗对面。',
    size: 64, colors: 12, star: 320, pixel: 4, time: '本周',
  },
  {
    id: 'c20', client: '站长', role: '拾光号', avatar: '站',
    line: '主灯第一次暗下去，我就在旁边。那道光斑的样子我记了三年，画下来给我吧。',
    size: 64, colors: 10, star: 340, pixel: 4, time: '本周',
  },
]

export const commKey = (uid) => 'comm:' + uid

export function readProgress(raw) {
  try {
    const p = JSON.parse(raw || '{}')
    return {
      done: Array.isArray(p.done) ? p.done.filter((x) => typeof x === 'string') : [],
      active: typeof p.active === 'string' ? p.active : '',
    }
  } catch {
    return { done: [], active: '' }
  }
}
