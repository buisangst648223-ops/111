import { Clock, Flame, ArrowRight, X, Users, FileText, Sparkles, Handshake, Gift } from 'lucide-react';
import { useState } from 'react';

const deals = [
  { price: '3824', save: '400', link: 'https://3.cn/2P4p-2zS' },
  { price: '5099', save: '200', link: 'https://3.cn/2P4p8-Jb' },
  { price: '6374', save: '1100', link: 'https://3.cn/2P-4pq0t' },
  { price: '9499', save: '900', link: 'https://3.cn/2P4puj-x' },
];

const saveColors = [
  'from-emerald-500 to-teal-500',
  'from-teal-500 to-cyan-500',
  'from-orange-500 to-red-500',
  'from-cyan-500 to-blue-500',
];

const saveBorders = [
  'border-emerald-500/30 hover:border-emerald-500/60',
  'border-teal-500/30 hover:border-teal-500/60',
  'border-orange-500/30 hover:border-orange-500/60',
  'border-cyan-500/30 hover:border-cyan-500/60',
];

function App() {
  const [showQR, setShowQR] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full">
          {/* Card */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 hover:border-emerald-500/30">
            {/* Header */}
            <div className="text-center mb-10">
              {/* Avatar */}
              <div className="relative inline-block mb-6">
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 p-1 shadow-lg shadow-emerald-500/30">
                  <img
                    src="/6dadfb719c8d5c929a1bcaf88c7d51f4.jpg"
                    alt="头像"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900">
                  <span className="text-xs font-bold text-white">CN</span>
                </div>
              </div>

              {/* Name */}
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">好运</span>
              </h1>

              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mt-4">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 text-sm font-medium">佛系搞钱博主</span>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent mb-10"></div>

            {/* About Section */}
            <div className="mb-10">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-400" />
                关于我
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-500/20 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">IP孵化</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">孵化两个垂类IP，私域2万人左右，粉丝方向为创业/投资，有合适后端业务可以合作</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-500/20 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">公众号情况</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">矩阵操盘30+公众号，单篇破40万阅读</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-500/20 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">佛系搞钱博主</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">做项目拆解、资源链接</p>
                    <p className="text-emerald-400 text-sm mt-1">#公众号：好运线报</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What I can provide Section */}
            <div className="mb-10">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Gift className="w-5 h-5 text-emerald-400" />
                我可以提供什么
              </h2>
              <div className="p-6 rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
                <ul className="text-gray-300 text-sm leading-relaxed space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">•</span>
                    <span>公众号深度变现玩法</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">•</span>
                    <span>各类互联网项目拆解</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">•</span>
                    <span>适合你的搞钱圈子</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-1">•</span>
                    <span>可落地的商业咨询</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Needs Section */}
            <div className="mb-10">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Handshake className="w-5 h-5 text-emerald-400" />
                合作需求
              </h2>
              <div className="p-6 rounded-xl bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20">
                <p className="text-gray-300 leading-relaxed">
                  寻找<span className="text-orange-400 font-semibold">靠谱绿色</span>后端项目合作
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent mb-10"></div>

            {/* Deals Section */}
            <div className="mb-10">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Gift className="w-5 h-5 text-emerald-400" />
                Mac mini 优惠购买链接
              </h2>
              <p className="text-gray-400 text-sm mb-4">送你几个关于Mac mini的优惠购买链接，希望对你有帮助哦~</p>

              {/* Sale time badge */}
              <div className="flex flex-wrap gap-2 mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 text-sm font-medium">每天 20:00 开售</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20">
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span className="text-orange-400 text-sm font-medium">需要预约</span>
                </div>
              </div>

              <div className="space-y-4">
                {deals.map((deal, index) => (
                  <a
                    key={index}
                    href={deal.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between p-5 rounded-xl bg-white/5 border ${saveBorders[index]} transition-all duration-300 hover:bg-white/10 group`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${saveColors[index]} flex items-center justify-center flex-shrink-0`}>
                        <span className="text-white font-bold text-sm">省{deal.save}</span>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-lg">¥{deal.price}<span className="text-gray-500 text-sm font-normal"> 下单</span></h3>
                        <p className="text-emerald-400 text-sm">省 ¥{deal.save}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 group-hover:text-emerald-400 transition-colors">
                      <span className="text-sm hidden md:inline">去抢购</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Section */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <span className="text-emerald-400">✉</span>
                联系我
              </h2>
              <button
                onClick={() => setShowQR(true)}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-lg shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.02] transition-all duration-300"
              >
                扫描微信二维码
              </button>
              <p className="text-center text-gray-500 text-sm mt-4">期待与您建立长期合作关系</p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-gray-600 text-sm">
              © 2024 好运 · 浙江杭州
            </p>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm">
          <div className="relative bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-300">
            {/* Close button */}
            <button
              onClick={() => setShowQR(false)}
              className="absolute -top-4 -right-4 p-2 rounded-full bg-emerald-500 text-white hover:bg-emerald-600 transition-colors shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">微信二维码</h3>
              <p className="text-gray-600 mb-6">扫描下方二维码添加微信</p>

              {/* QR Code Image */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 inline-block">
                <img
                  src="/2316469a558bbd597524a4ad9074adf9.jpg"
                  alt="微信二维码"
                  className="w-64 h-64 object-contain"
                />
              </div>

              <p className="text-gray-500 text-sm mt-6">添加备注：寻找项目合作</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
