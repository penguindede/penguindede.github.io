window.CHAPTERS_VOL2 = [
  {
    id: 'u6',
    volume: 'vol2',
    code: '單元 06',
    grade: '第二冊 · 七年級下學期',
    title: '生殖',
    description: '一顆細胞怎麼一分為二、精子跟卵子染色體為什麼要減半？不用爸媽配對就能生寶寶的無性生殖，以及動物跟開花植物怎麼延續下一代，一次看懂！',
    conceptCount: '4 大圖文重點',
    richSections: [
      {
        id: 'u6-s1',
        num: '重點 01',
        navLabel: '01 細胞分裂與減數分裂',
        tag: '分裂機制',
        title: '長高靠「細胞分裂」，生精子卵子靠「減數分裂」！',
        oneLiner: '細胞分裂複製 1 次分 1 次、染色體套數不變（2n→2n）；減數分裂複製 1 次分 2 次、染色體直接減半（2n→n）！',
        points: [
          {
            lead: '先懂雙套（2n）與單套（n）',
            text: '一般體細胞裡的染色體都是兩兩成對（叫做 <span class="kw">同源染色體</span>，一條來自爸爸、一條來自媽媽），稱為 <span class="kw">雙套（2n）</span>；精子與卵等 <span class="kw-amber">配子</span> 每對只拿一條，稱為 <span class="kw-amber">單套（n）</span>。'
          },
          {
            lead: '細胞分裂：影印機模式（2n → 2 個 2n）',
            text: '發生在一般體細胞，用來長大、修補傷口或無性生殖。染色體 <span class="kw">複製 1 次、分裂 1 次</span>，生出 2 顆跟原本一模一樣的子細胞！'
          },
          {
            lead: '減數分裂：產配子專用（2n → 4 個 n）',
            text: '發生在生殖母細胞產生精子、卵子時。染色體 <span class="kw-amber">複製 1 次、連續分裂 2 次</span>，最後產生 4 顆染色體減半的配子（像人類體細胞 46 條，減數分裂後精子或卵各剩 23 條，受精後才能剛好變回 46 條！）。'
          }
        ],
        tip: '超常考數字題：不管哪種分裂，染色體都「只複製 1 次」！差別只在分裂幾次：細胞分裂分 1 次生 2 個；減數分裂分 2 次生 4 個，而且「第一次分裂」就把同源染色體分開了！',
        diagramCaption: '圖解：左邊細胞分裂生出 2 顆完整雙套細胞；右邊減數分裂連分兩次，生出 4 顆染色體減半的配子。',
        svg: `<svg viewBox="0 0 420 300" class="w-full h-auto" role="img" aria-label="細胞分裂與減數分裂染色體變化比較圖">
          <!-- Left: Mitosis -->
          <rect x="8" y="10" width="194" height="280" rx="10" fill="#F2F9F3" stroke="#005235" stroke-width="1.6"/>
          <text x="105" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">細胞分裂（體細胞）</text>
          <text x="105" y="52" text-anchor="middle" font-size="10.5" fill="#2A5A3E">複製 1 次・分裂 1 次</text>
          <!-- Parent 2n -->
          <circle cx="105" cy="90" r="24" fill="#FFFFFF" stroke="#005235" stroke-width="2"/>
          <text x="105" y="95" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">2n</text>
          <text x="105" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#005235">↓ 複製 1 次</text>
          <circle cx="105" cy="164" r="24" fill="#E9F3EA" stroke="#005235" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="105" y="169" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">複製加倍</text>
          <line x1="94" y1="188" x2="72" y2="212" stroke="#005235" stroke-width="2"/>
          <line x1="116" y1="188" x2="138" y2="212" stroke="#005235" stroke-width="2"/>
          <!-- 2 Daughters 2n -->
          <circle cx="64" cy="236" r="22" fill="#005235"/>
          <text x="64" y="241" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">2n</text>
          <circle cx="146" cy="236" r="22" fill="#005235"/>
          <text x="146" y="241" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">2n</text>
          <text x="105" y="278" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">2 個子細胞（套數不變）</text>

          <!-- Right: Meiosis -->
          <rect x="216" y="10" width="196" height="280" rx="10" fill="#FFF8F2" stroke="#D97707" stroke-width="1.6"/>
          <text x="314" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">減數分裂（產配子）</text>
          <text x="314" y="52" text-anchor="middle" font-size="10.5" fill="#7D4912">複製 1 次・分裂 2 次</text>
          <!-- Parent 2n -->
          <circle cx="314" cy="86" r="22" fill="#FFFFFF" stroke="#904D00" stroke-width="2"/>
          <text x="314" y="91" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">2n</text>
          <text x="314" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#904D00">↓ 複製後第 1 次分裂</text>
          <!-- Mid 2 cells -->
          <circle cx="274" cy="152" r="18" fill="#FFEDE3" stroke="#D97707" stroke-width="1.8"/>
          <text x="274" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">n</text>
          <circle cx="354" cy="152" r="18" fill="#FFEDE3" stroke="#D97707" stroke-width="1.8"/>
          <text x="354" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">n</text>
          <text x="314" y="190" text-anchor="middle" font-size="10" font-weight="700" fill="#904D00">↓ 第 2 次分裂</text>
          <!-- 4 Daughters n -->
          <circle cx="244" cy="232" r="16" fill="#904D00"/><text x="244" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">n</text>
          <circle cx="290" cy="232" r="16" fill="#904D00"/><text x="290" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">n</text>
          <circle cx="338" cy="232" r="16" fill="#904D00"/><text x="338" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">n</text>
          <circle cx="384" cy="232" r="16" fill="#904D00"/><text x="384" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">n</text>
          <text x="314" y="278" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">4 個配子（染色體減半！）</text>
        </svg>`
      },
      {
        id: 'u6-s2',
        num: '重點 02',
        navLabel: '02 無性生殖大集合',
        tag: '無性繁殖',
        title: '不用找伴侶也能複製貼上！7 種常見無性生殖',
        oneLiner: '無性生殖不需配子結合，直接靠「細胞分裂」生出基因 100% 相同的複製品：繁殖超快、能保留好品種，但怕環境劇變！',
        points: [
          {
            lead: '單細胞與低等動物的招數',
            text: '① <span class="kw">分裂生殖</span>：一隻直接裂成兩隻（變形蟲、草履蟲、細菌）。<br>② <span class="kw">出芽生殖</span>：身體側邊長小芽脫落（酵母菌、水螅）。<br>③ <span class="kw">斷裂生殖</span>：身體斷成好幾截，每截都長成一整隻（渦蟲、海星）。'
          },
          {
            lead: '真菌與植物的招數',
            text: '④ <span class="kw">孢子繁殖</span>：靠隨風飄散的孢子（黴菌、香菇、蕨類）。<br>⑤ <span class="kw-amber">營養器官繁殖</span>：直接用根、莖、葉種出新植物！例如 <span class="kw">甘藷（塊根）</span>、<span class="kw">馬鈴薯（塊莖）</span>、<span class="kw">草莓（匍匐莖）</span>、<span class="kw">落地生根（葉）</span>。'
          },
          {
            lead: '人類幫生物開外掛',
            text: '⑥ <span class="kw">組織培養</span>：切一小塊植物組織在試管裡大量培育（蘭花常用）。<br>⑦ <span class="kw">複製繁殖</span>：如複製羊桃莉，一樣沒有經過受精，算無性生殖！'
          }
        ],
        tip: '農夫種出超甜的西瓜或蓮霧，想讓下一代「保證一樣甜」，要用哪種繁殖？答案是「無性生殖（如營養器官繁殖或嫁接）」！用種子（有性生殖）會產生變異，不一定跟原本一樣甜！',
        diagramCaption: '圖解：6 種段考最愛出現的無性生殖代表生物與繁殖部位速查卡。',
        svg: `<svg viewBox="0 0 420 275" class="w-full h-auto" role="img" aria-label="六種常見無性生殖方式與代表生物圖鑑">
          <text x="210" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">無性生殖 6 大常考代表（全是細胞分裂！）</text>
          <!-- Row 1 -->
          <rect x="10" y="36" width="126" height="96" rx="10" fill="#FFFDF9" stroke="#C8DFD0"/>
          <text x="73" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">分裂生殖</text>
          <circle cx="56" cy="86" r="11" fill="#A5D4B3"/><circle cx="90" cy="86" r="11" fill="#A5D4B3"/>
          <text x="73" y="118" text-anchor="middle" font-size="10.5" fill="#4A5550">變形蟲・草履蟲</text>

          <rect x="147" y="36" width="126" height="96" rx="10" fill="#FFFDF9" stroke="#C8DFD0"/>
          <text x="210" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">出芽生殖</text>
          <circle cx="202" cy="88" r="14" fill="#F2DEC1" stroke="#904D00"/><circle cx="222" cy="76" r="7" fill="#FFEDE3" stroke="#904D00"/>
          <text x="210" y="118" text-anchor="middle" font-size="10.5" fill="#4A5550">酵母菌・水螅</text>

          <rect x="284" y="36" width="126" height="96" rx="10" fill="#FFFDF9" stroke="#C8DFD0"/>
          <text x="347" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">斷裂生殖</text>
          <rect x="314" y="80" width="26" height="12" rx="6" fill="#B6DDF0" stroke="#3D85A8"/>
          <rect x="352" y="80" width="26" height="12" rx="6" fill="#B6DDF0" stroke="#3D85A8"/>
          <text x="347" y="118" text-anchor="middle" font-size="10.5" fill="#4A5550">渦蟲・海星</text>

          <!-- Row 2: Vegetative -->
          <rect x="10" y="144" width="126" height="96" rx="10" fill="#FFEDE3" stroke="#D97707"/>
          <text x="73" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">塊根繁殖</text>
          <ellipse cx="73" cy="194" rx="22" ry="12" fill="#D98A4E"/>
          <text x="73" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4D2600">甘藷（地瓜）</text>

          <rect x="147" y="144" width="126" height="96" rx="10" fill="#FFEDE3" stroke="#D97707"/>
          <text x="210" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">塊莖繁殖</text>
          <ellipse cx="210" cy="194" rx="20" ry="13" fill="#E3C08D"/>
          <circle cx="204" cy="190" r="2.2" fill="#6E4212"/><circle cx="218" cy="197" r="2.2" fill="#6E4212"/>
          <text x="210" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4D2600">馬鈴薯（芽眼）</text>

          <rect x="284" y="144" width="126" height="96" rx="10" fill="#E9F3EA" stroke="#005235"/>
          <text x="347" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">葉片繁殖</text>
          <ellipse cx="347" cy="194" rx="24" ry="11" fill="#5D9E73"/>
          <circle cx="332" cy="184" r="3" fill="#003823"/><circle cx="362" cy="184" r="3" fill="#003823"/>
          <text x="347" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#003823">落地生根（葉緣）</text>

          <text x="210" y="264" text-anchor="middle" font-size="11" font-weight="700" fill="#4A5550">優點：快、保留優良性狀 ｜ 缺點：基因全相同，不利演化</text>
        </svg>`
      },
      {
        id: 'u6-s3',
        num: '重點 03',
        navLabel: '03 動物的有性生殖',
        tag: '動物生殖',
        title: '精子遇上卵子！體外／體內受精與卵生／胎生怎麼分？',
        oneLiner: '有性生殖結合爸爸媽媽兩邊的基因，小孩各具特色最利於演化！陸地動物大多採「體內受精」來保護精卵！',
        points: [
          {
            lead: '有性生殖標準流程',
            text: '親代經 <span class="kw">減數分裂</span> 產生精子（n）和卵（n）→ <span class="kw-amber">受精</span> 合成受精卵（2n）→ 經多次 <span class="kw">細胞分裂與分化</span> 發育成新個體！'
          },
          {
            lead: '受精方式：看精卵在哪裡見面',
            text: '• <span class="kw">體外受精</span>：大部分水生動物（魚類）和兩生類（青蛙），直接把大量精卵排在水裡受精，成功率較低所以產卵量超大。<br>• <span class="kw-amber">體內受精</span>：陸生動物（昆蟲、爬蟲、鳥、哺乳類）和少數水生動物（鯨魚、大肚魚、鯊魚），受精成功率高！'
          },
          {
            lead: '胚胎發育：卵生 vs. 胎生（看養分誰出！）',
            text: '• <span class="kw">卵生</span>：胚胎在體外發育，養分全部靠 <span class="kw">卵黃</span>（大部分魚類、兩生、爬蟲、鳥類，還有哺乳類的鴨嘴獸！）。<br>• <span class="kw-amber">胎生</span>：胚胎在媽媽 <span class="kw-amber">子宮</span> 裡發育，靠 <span class="kw-amber">胎盤與臍帶</span> 從母體拿養分（大多數哺乳類）。'
          }
        ],
        tip: '雞蛋構造常考題：我們吃到的「蛋黃＋蛋白」都是提供胚胎的養分，真正會發育成小雞的只有蛋黃表面那個小小圓圓的「胚盤」（小白點）！另外，母雞下蛋前一定要「體內受精」，生出來才是有受精的蛋！',
        diagramCaption: '圖解：上方為人類有性生殖從受精到發育的染色體變化；下方對比卵生與胎生的發育與養分來源。',
        svg: `<svg viewBox="0 0 420 275" class="w-full h-auto" role="img" aria-label="動物有性生殖流程與卵生胎生對比圖">
          <text x="14" y="22" font-size="12.5" font-weight="700" fill="#005235">① 人類有性生殖：從單套變回雙套</text>
          <rect x="10" y="34" width="400" height="92" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <circle cx="52" cy="64" r="14" fill="#B6DDF0" stroke="#1B5B7A"/>
          <text x="52" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#133852">精子 n</text>
          <circle cx="52" cy="100" r="14" fill="#FCE2DF" stroke="#C94A4A"/>
          <text x="52" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#942626">卵 n</text>
          <text x="92" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">受精→</text>
          <circle cx="144" cy="82" r="24" fill="#FFEDE3" stroke="#D97707" stroke-width="2"/>
          <text x="144" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">受精卵</text>
          <text x="144" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">(2n)</text>
          <text x="206" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#005235">細胞分裂</text>
          <text x="206" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">――→</text>
          <text x="206" y="108" text-anchor="middle" font-size="10" fill="#2A5A3E">＋細胞分化</text>
          <rect x="248" y="54" width="148" height="54" rx="10" fill="#005235"/>
          <text x="322" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">👶 胎兒（子宮發育）</text>
          <text x="322" y="96" text-anchor="middle" font-size="10" fill="#E9F3EA">胎盤＋臍帶拿媽媽養分</text>

          <text x="14" y="154" font-size="12.5" font-weight="700" fill="#005235">② 卵生 vs. 胎生 怎麼分？</text>
          <rect x="10" y="166" width="194" height="96" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="107" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#904D00">🥚 卵生動物</text>
          <text x="107" y="212" text-anchor="middle" font-size="11" fill="#4A5550">發育場所：母體外（蛋裡）</text>
          <text x="107" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">養分來源：卵黃（蛋黃）</text>
          <text x="107" y="252" text-anchor="middle" font-size="10" fill="#6B726E">魚・兩生・爬蟲・鳥・鴨嘴獸</text>

          <rect x="216" y="166" width="194" height="96" rx="10" fill="#E9F3EA" stroke="#005235"/>
          <text x="313" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">🍼 胎生動物</text>
          <text x="313" y="212" text-anchor="middle" font-size="11" fill="#2A5A3E">發育場所：母體子宮內</text>
          <text x="313" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">養分來源：母體（胎盤臍帶）</text>
          <text x="313" y="252" text-anchor="middle" font-size="10" fill="#2A5A3E">多數哺乳類（人、鯨、貓狗）</text>
        </svg>`
      },
      {
        id: 'u6-s4',
        num: '重點 04',
        navLabel: '04 開花植物的有性生殖',
        tag: '植物生殖',
        title: '花朵怎麼變成好吃的水果？記住「子房變果實、胚珠變種子」！',
        oneLiner: '花粉靠風或昆蟲送到雌蕊柱頭後，長出花粉管送精細胞進去受精——接著子房膨大變果實、胚珠變種子！',
        points: [
          {
            lead: '花朵的 4 個基本構造',
            text: '從外到內是 <span class="kw">萼片</span>（保護花苞）、<span class="kw">花瓣</span>（鮮豔吸引昆蟲）、<span class="kw">雄蕊</span>（頂端花藥裝著花粉）、<span class="kw-amber">雌蕊</span>（最上面是柱頭，底下膨大的叫子房，子房裡面住著胚珠！）。'
          },
          {
            lead: '植物版的受精接力（不用靠水游泳！）',
            text: '花粉藉風、水、昆蟲傳到雌蕊柱頭 → 萌發長出一條 <span class="kw">花粉管</span> → 精細胞搭著花粉管直達 <span class="kw-amber">胚珠</span> 與卵結合變成受精卵！'
          },
          {
            lead: '受精後的超級變身（段考必考配對！）',
            text: '受精完成後，花瓣雄蕊會枯萎掉落，而：<br>• <span class="kw">子房</span> → 發育變成 <span class="kw">果實</span>（我們吃的果肉）<br>• <span class="kw-amber">胚珠</span> → 發育變成 <span class="kw-amber">種子</span><br>• <span class="kw">受精卵</span> → 發育變成種子裡面的 <span class="kw">胚</span>！'
          }
        ],
        tip: '段考必出水果題：為什麼一顆芒果只有 1 顆大種子，而一顆木瓜或西瓜裡面有上百顆黑籽？答案：「因為芒果的子房裡只有 1 個胚珠；西瓜的子房裡有上百個胚珠都成功受精了！」',
        diagramCaption: '圖解：從傳粉、萌發花粉管受精，到「子房變果實、胚珠變種子」的完整對應關係。',
        svg: `<svg viewBox="0 0 420 275" class="w-full h-auto" role="img" aria-label="開花植物傳粉受精與子房發育成果實胚珠發育成種子圖">
          <!-- Step 1: Pollination -->
          <rect x="10" y="14" width="122" height="156" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="71" y="36" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">1. 傳粉</text>
          <circle cx="48" cy="70" r="10" fill="#F5B041"/>
          <text x="48" y="96" text-anchor="middle" font-size="10" fill="#904D00">雄蕊花粉</text>
          <path d="M58 66 Q76 48 92 66" fill="none" stroke="#D97707" stroke-width="2"/>
          <polygon points="94,69 86,67 93,61" fill="#D97707"/>
          <ellipse cx="96" cy="74" rx="12" ry="6" fill="#5D9E73"/>
          <rect x="92" y="80" width="8" height="32" fill="#A5D4B3"/>
          <ellipse cx="96" cy="126" rx="18" ry="20" fill="#E9F3EA" stroke="#005235" stroke-width="1.6"/>
          <circle cx="96" cy="126" r="6" fill="#D97707"/>
          <text x="71" y="160" text-anchor="middle" font-size="10" fill="#4A5550">花粉落於雌蕊柱頭</text>

          <text x="142" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="#005235">→</text>

          <!-- Step 2: Pollen Tube -->
          <rect x="152" y="14" width="118" height="156" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="211" y="36" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">2. 花粉管受精</text>
          <ellipse cx="211" cy="64" rx="14" ry="7" fill="#5D9E73"/>
          <rect x="206" y="71" width="10" height="34" fill="#A5D4B3"/>
          <ellipse cx="211" cy="122" rx="22" ry="22" fill="#E9F3EA" stroke="#005235" stroke-width="1.8"/>
          <circle cx="211" cy="124" r="8" fill="#FFEDE3" stroke="#D97707"/>
          <line x1="211" y1="64" x2="211" y2="122" stroke="#D97707" stroke-width="2.2" stroke-dasharray="3 2"/>
          <text x="211" y="160" text-anchor="middle" font-size="10" fill="#2A5A3E">精細胞進入胚珠受精</text>

          <text x="280" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="#005235">→</text>

          <!-- Step 3: Fruit & Seed -->
          <rect x="290" y="14" width="120" height="156" rx="10" fill="#FFF8F2" stroke="#D97707"/>
          <text x="350" y="36" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">3. 結果實</text>
          <circle cx="350" cy="96" r="34" fill="#F7C99B" stroke="#D97707" stroke-width="2"/>
          <ellipse cx="350" cy="96" rx="11" ry="15" fill="#6E4212"/>
          <text x="350" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">果肉＝子房</text>
          <text x="350" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4D2600">種子＝胚珠</text>

          <!-- Bottom Golden Matching Strip -->
          <rect x="10" y="186" width="400" height="78" rx="10" fill="#E9F3EA" stroke="#005235" stroke-opacity="0.35"/>
          <text x="210" y="208" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">★ 段考必背 3 大變身配對</text>
          <text x="80" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">子房 → 果實</text>
          <text x="210" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">胚珠 → 種子</text>
          <text x="340" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#1B5B7A">受精卵 → 胚</text>
          <text x="210" y="256" text-anchor="middle" font-size="10.5" fill="#4A5550">果實有幾顆種子 ＝ 當初有幾個胚珠受精成功！</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜細胞分裂 vs. 減數分裂完整比較',
        headers: ['比較項目', '細胞分裂', '減數分裂'],
        rows: [
          ['發生時機與部位', '體細胞（生長、修補、無性生殖）', '生殖母細胞產生配子時（精巢、卵巢、花藥、胚珠）'],
          ['染色體複製＆分裂', '複製 1 次、分裂 1 次', '複製 1 次、分裂 2 次'],
          ['產生子細胞數量', '2 個', '4 個'],
          ['子細胞染色體套數', '雙套（2n），與原本相同', '單套（n），變成原本的一半'],
          ['含同源染色體嗎？', '✓ 有（成對存在）', '✕ 無（第一次分裂已分開）']
        ]
      },
      {
        title: '速查表 2｜無性生殖 vs. 有性生殖比較',
        headers: ['比較項目', '無性生殖', '有性生殖'],
        rows: [
          ['需要配子受精嗎？', '✕ 不需要（單一親代即可）', '✓ 需要（精子與卵受精）'],
          ['經過減數分裂嗎？', '✕ 沒有（只行細胞分裂）', '✓ 有（先減數分裂產生配子）'],
          ['子代跟親代像嗎？', '完全相同（基因 100% 複製）', '不完全相同（具有遺傳變異）'],
          ['優缺點', '快、能保留好品種，但不利演化', '較慢，但變異多、有利適應環境與演化']
        ]
      }
    ]
  },

  {
    id: 'u7',
    volume: 'vol2',
    code: '單元 07',
    grade: '第二冊 · 七年級下學期',
    title: '遺傳',
    description: '為什麼爸媽都是雙眼皮，卻可能生出單眼皮小孩？生男生女機率怎麼算？ABO 血型、突變和基因轉殖到底在幹嘛？這單元用棋盤方格一次算清楚！',
    conceptCount: '4 大圖文重點',
    richSections: [
      {
        id: 'u7-s1',
        num: '重點 01',
        navLabel: '01 基因與孟德爾法則',
        tag: '孟德爾定律',
        title: '高莖配高莖竟然生出矮莖？用棋盤方格秒算遺傳機率！',
        oneLiner: '控制性狀的「等位基因」總是成雙成對，只要有一個強勢的大寫「顯性」就會聽它的；只有兩個都是小寫「隱性」才會出現隱性特徵！',
        points: [
          {
            lead: '先記清楚大小順序（必考！）',
            text: '<span class="kw">細胞核 ＞ 染色體 ＞ DNA ＞ 基因</span>。基因就是 DNA 上面負責控制某一種特徵（像身高、花色、眼皮）的一小段密碼，成對住在同源染色體的相對位置上！'
          },
          {
            lead: '孟德爾的豌豆實驗 3 大重點',
            text: '① 基因分 <span class="kw">顯性（大寫如 T）</span> 與 <span class="kw-amber">隱性（小寫如 t）</span>，像 Tt 同時存在時只表現顯性（高莖），只有 tt 才表現隱性（矮莖）。<br>② 產生配子時，成對基因會各自獨立分開（Tt 可產 T 或 t 配子）。<br>③ 受精時自由配對，畫出 <span class="kw">2×2 棋盤方格</span> 就能秒算子代機率！'
          },
          {
            lead: '超經典考題：Tt × Tt 會生出什麼？',
            text: '棋盤方格結果是 <span class="kw">TT：Tt：tt ＝ 1：2：1</span>，所以表現出來是「高莖：矮莖 ＝ <span class="kw-amber">3：1</span>」，出現矮莖的機率是 <span class="kw-amber">25%（1/4）</span>！'
          }
        ],
        tip: '秒殺解題口訣：「無中生有，生出的是隱性！」只要看到爸媽都是雙眼皮（或捲舌），卻生出單眼皮（不捲舌）的小孩，立刻秒知：爸媽一定是「Aa × Aa」，而且單眼皮一定是隱性（aa）！',
        diagramCaption: '圖解：左邊呈現遺傳物質由大到小的包含層次；右邊示範 Tt × Tt 的棋盤方格機率計算法。',
        svg: `<svg viewBox="0 0 420 275" class="w-full h-auto" role="img" aria-label="細胞核染色體DNA基因大小層次與棋盤方格圖">
          <!-- Left: Size Hierarchy -->
          <rect x="8" y="10" width="186" height="254" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="101" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">大小層次（大 → 小）</text>
          <rect x="26" y="48" width="150" height="36" rx="8" fill="#005235"/>
          <text x="101" y="71" text-anchor="middle" font-size="12.5" font-weight="700" fill="#FFFFFF">細胞核（最大）</text>
          <text x="101" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">∨</text>
          <rect x="38" y="104" width="126" height="36" rx="8" fill="#1B6B4A"/>
          <text x="101" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">染色體（成對）</text>
          <text x="101" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">∨</text>
          <rect x="50" y="160" width="102" height="36" rx="8" fill="#5D9E73"/>
          <text x="101" y="183" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">DNA（雙股）</text>
          <text x="101" y="211" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">∨</text>
          <rect x="60" y="216" width="82" height="34" rx="8" fill="#D97707"/>
          <text x="101" y="238" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">基因（片段）</text>

          <!-- Right: Punnett Square -->
          <rect x="206" y="10" width="206" height="254" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="309" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">棋盤方格：Tt × Tt</text>
          <!-- Grid -->
          <rect x="234" y="54" width="46" height="40" fill="#F2F4F2" stroke="#CBD4CE"/>
          <text x="257" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#4A5550">配子</text>
          <rect x="280" y="54" width="54" height="40" fill="#E9F3EA" stroke="#CBD4CE"/>
          <text x="307" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">T</text>
          <rect x="334" y="54" width="54" height="40" fill="#FFEDE3" stroke="#CBD4CE"/>
          <text x="361" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">t</text>

          <rect x="234" y="94" width="46" height="46" fill="#E9F3EA" stroke="#CBD4CE"/>
          <text x="257" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">T</text>
          <rect x="280" y="94" width="54" height="46" fill="#FFFFFF" stroke="#CBD4CE"/>
          <text x="307" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#003823">TT</text>
          <rect x="334" y="94" width="54" height="46" fill="#FFFFFF" stroke="#CBD4CE"/>
          <text x="361" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#003823">Tt</text>

          <rect x="234" y="140" width="46" height="46" fill="#FFEDE3" stroke="#CBD4CE"/>
          <text x="257" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">t</text>
          <rect x="280" y="140" width="54" height="46" fill="#FFFFFF" stroke="#CBD4CE"/>
          <text x="307" y="168" text-anchor="middle" font-size="13.5" font-weight="700" fill="#003823">Tt</text>
          <rect x="334" y="140" width="54" height="46" fill="#FFEDE3" stroke="#D97707" stroke-width="1.8"/>
          <text x="361" y="168" text-anchor="middle" font-size="13.5" font-weight="700" fill="#904D00">tt ★</text>

          <text x="309" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">高莖（TT、Tt）：3/4（75%）</text>
          <text x="309" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">矮莖（tt）：1/4（25%）</text>
          <text x="309" y="254" text-anchor="middle" font-size="10" fill="#6B726E">無中生有，生出的一定是隱性！</text>
        </svg>`
      },
      {
        id: 'u7-s2',
        num: '重點 02',
        navLabel: '02 人類遺傳與性別決定',
        tag: '人類遺傳',
        title: '生男生女誰決定？ABO 血型跟身高遺傳有什麼不同？',
        oneLiner: '媽媽的卵子永遠只給 X，爸爸的精子可能給 X 或 Y，所以生男生女永遠是「爸爸的精子」決定，每胎都是各 50%！',
        points: [
          {
            lead: '單基因遺傳 vs. 多基因遺傳',
            text: '• <span class="kw">單基因遺傳</span>：只由一對等位基因決定，特徵分界超清楚（像單／雙眼皮、捲舌、ABO 血型）。<br>• <span class="kw-amber">多基因遺傳</span>：由好多對基因一起決定，會呈現連續變化（像身高、體重、膚色，從高到矮有各種程度！）。'
          },
          {
            lead: '人類 23 對染色體（22 對體 ＋ 1 對性）',
            text: '女生性染色體是 <span class="kw">XX</span>，男生是 <span class="kw-amber">XY</span>。減數分裂後，媽媽的卵子 100% 帶 <span class="kw">X</span>；爸爸的精子有一半帶 <span class="kw">X</span>、一半帶 <span class="kw-amber">Y</span>。遇到 X 生女生、遇到 Y 生男生，機率永遠 <span class="kw">各 50%</span>！'
          },
          {
            lead: 'ABO 血型（3 種等位基因：Iᴬ、Iᴮ、i）',
            text: '<span class="kw">Iᴬ</span> 和 <span class="kw">Iᴮ</span> 都是顯性、勢均力敵（一起出現就是 <span class="kw-amber">AB 型</span>），<span class="kw">i</span> 是隱性（兩個都是 ii 才是 O 型）。所以 A 型可能是 IᴬIᴬ 或 Iᴬi，B 型可能是 IᴮIᴮ 或 Iᴮi！'
          }
        ],
        tip: '超經典機率陷阱：「一對夫妻前面連生 3 個女兒，第 4 胎生男生的機率是多少？」答案還是「50%（1/2）」！每一胎都是獨立事件，跟前面生了幾個完全無關！',
        diagramCaption: '圖解：左邊展示 XY 性別遺傳每胎各 50% 的原因；右邊比較單基因與多基因遺傳的特徵分布。',
        svg: `<svg viewBox="0 0 420 265" class="w-full h-auto" role="img" aria-label="人類XX與XY性別決定與單多基因遺傳對比圖">
          <!-- Left: Sex Determination -->
          <rect x="8" y="10" width="212" height="244" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="114" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">生男生女誰決定？</text>
          <rect x="24" y="48" width="76" height="36" rx="8" fill="#EEF6FB" stroke="#3D85A8"/>
          <text x="62" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B5B7A">父：XY</text>
          <rect x="128" y="48" width="76" height="36" rx="8" fill="#FCE2DF" stroke="#C94A4A"/>
          <text x="166" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#942626">母：XX</text>

          <!-- Gametes -->
          <text x="42" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#1B5B7A">X 精子</text>
          <text x="86" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">Y 精子</text>
          <text x="166" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#942626">只有 X 卵</text>

          <!-- Results -->
          <rect x="20" y="138" width="88" height="62" rx="8" fill="#FCE2DF" stroke="#C94A4A"/>
          <text x="64" y="164" text-anchor="middle" font-size="13" font-weight="700" fill="#942626">XX 女生</text>
          <text x="64" y="186" text-anchor="middle" font-size="11" fill="#7D3C3C">機率 50%</text>

          <rect x="120" y="138" width="88" height="62" rx="8" fill="#EEF6FB" stroke="#3D85A8"/>
          <text x="164" y="164" text-anchor="middle" font-size="13" font-weight="700" fill="#1B5B7A">XY 男生</text>
          <text x="164" y="186" text-anchor="middle" font-size="11" fill="#3B6982">機率 50%</text>
          <text x="114" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#005235">由爸爸的精子決定（每胎獨立）</text>

          <!-- Right: Single vs Polygenic -->
          <rect x="232" y="10" width="180" height="116" rx="10" fill="#E9F3EA" stroke="#005235"/>
          <text x="322" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">單基因遺傳（1 對基因）</text>
          <rect x="256" y="54" width="46" height="40" rx="4" fill="#005235"/>
          <rect x="336" y="68" width="46" height="26" rx="4" fill="#5D9E73"/>
          <text x="322" y="114" text-anchor="middle" font-size="10.5" fill="#2A5A3E">界線分明：雙眼皮・ABO 血型</text>

          <rect x="232" y="138" width="180" height="116" rx="10" fill="#FFEDE3" stroke="#D97707"/>
          <text x="322" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">多基因遺傳（多對基因）</text>
          <path d="M250 222 Q322 162 394 222" fill="#D97707" fill-opacity="0.3" stroke="#904D00" stroke-width="2"/>
          <text x="322" y="242" text-anchor="middle" font-size="10.5" fill="#7D4912">連續變化：身高・體重・膚色</text>
        </svg>`
      },
      {
        id: 'u7-s3',
        num: '重點 03',
        navLabel: '03 突變與遺傳諮詢',
        tag: '突變與疾病',
        title: '基因突變一定會遺傳嗎？什麼是性聯遺傳？',
        oneLiner: '基因突變大多有害但也是演化的原料；記得只有發生在「生殖細胞（精卵）」的突變，才會遺傳給下一代！',
        points: [
          {
            lead: '突變發生的位置決定會不會遺傳',
            text: '皮膚曬太多紫外線發生突變（體細胞突變），只影響自己、不會傳給小孩；只有發生在 <span class="kw-amber">生殖細胞（精子或卵）</span> 的突變，才會遺傳給下一代！'
          },
          {
            lead: '自然突變 vs. 人為誘變',
            text: '自然突變機率很低，但接觸 <span class="kw-amber">物理因子</span>（X 光、紫外線、放射線）或 <span class="kw-amber">化學因子</span>（亞硝酸鹽、戴奧辛、防腐劑、染劑）會讓突變機率大幅飆高！'
          },
          {
            lead: '遺傳疾病與「性聯遺傳」',
            text: '像是 <span class="kw">紅綠色盲</span>、<span class="kw">血友病</span> 的缺陷基因剛好住在 X 染色體上，稱為 <span class="kw-amber">性聯遺傳</span>（男生只有一條 X 沒有備胎，所以發病機率比女生高！）。婚前可透過 <span class="kw">遺傳諮詢</span> 了解風險，並避免近親結婚。'
          }
        ],
        tip: '常考觀念題：「基因突變全部都是壞事嗎？」不對喔！雖然大部分突變對生物有害，但極少數有利的突變能創造新性狀，是「生物演化的重要原動力」！',
        diagramCaption: '圖解：左邊區分體細胞突變與生殖細胞突變的遺傳結果；右邊列出常見物理與化學誘變因子。',
        svg: `<svg viewBox="0 0 420 250" class="w-full h-auto" role="img" aria-label="體細胞與生殖細胞突變差異及誘變因子圖">
          <rect x="10" y="12" width="194" height="106" rx="10" fill="#F4F5F2" stroke="#B5B8B4"/>
          <text x="107" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#333">體細胞突變（如皮膚）</text>
          <text x="107" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#666">✕ 不會遺傳給下一代</text>
          <text x="107" y="92" text-anchor="middle" font-size="10.5" fill="#666">僅影響當事人本身健康</text>

          <rect x="10" y="130" width="194" height="106" rx="10" fill="#FFF5F5" stroke="#C94A4A" stroke-width="1.6"/>
          <text x="107" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#A62B2B">生殖細胞突變（精／卵）</text>
          <text x="107" y="182" text-anchor="middle" font-size="12.5" font-weight="700" fill="#C94A4A">✓ 會遺傳給下一代！</text>
          <text x="107" y="210" text-anchor="middle" font-size="10.5" fill="#7D3C3C">也是生物演化的原動力之一</text>

          <rect x="216" y="12" width="194" height="224" rx="10" fill="#FFF8F2" stroke="#D97707" stroke-width="1.5"/>
          <text x="313" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="#904D00">⚠️ 人為誘變因子（機率高）</text>
          <rect x="230" y="50" width="166" height="72" rx="8" fill="#FFFFFF" stroke="#E5DDD0"/>
          <text x="313" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">☢️ 物理因子</text>
          <text x="313" y="94" text-anchor="middle" font-size="11" fill="#4A5550">X 光・紫外線・放射線</text>
          <rect x="230" y="134" width="166" height="86" rx="8" fill="#FFFFFF" stroke="#E5DDD0"/>
          <text x="313" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#A62B2B">🧪 化學因子</text>
          <text x="313" y="178" text-anchor="middle" font-size="11" fill="#4A5550">亞硝酸鹽・戴奧辛</text>
          <text x="313" y="198" text-anchor="middle" font-size="11" fill="#4A5550">部分防腐劑・染劑</text>
        </svg>`
      },
      {
        id: 'u7-s4',
        num: '重點 04',
        navLabel: '04 現代生物技術',
        tag: '現代生技',
        title: '讓細菌幫人類做胰島素？基因轉殖與複製生物',
        oneLiner: '科學家能像剪貼檔案一樣，把有用的基因剪下來貼進別的生物裡，用來大量生產藥物或改良農作物！',
        points: [
          {
            lead: '基因轉殖技術（跨物種剪貼基因！）',
            text: '把「人類製造胰島素的基因」剪下來植入 <span class="kw">細菌</span> 體內，細菌繁殖超快，馬上變成迷你製藥廠，源源不絕幫糖尿病患者生產人類胰島素！'
          },
          {
            lead: '基因改造生物（GMO）',
            text: '透過基因轉殖改良出的農作物或生物，例如能抵抗害蟲的玉米、耐除草劑的大豆、會發螢光的斑馬魚。但使用時也要注意生態平衡與食品安全！'
          },
          {
            lead: '複製生物（如複製羊桃莉）',
            text: '把 A 羊乳腺細胞的 <span class="kw-amber">細胞核</span> 放進 B 羊去掉核的卵裡，再請 C 羊代孕生下桃莉羊——因為 DNA 全來自 A 羊，所以桃莉長得跟 <span class="kw">提供細胞核的 A 羊</span> 一模一樣！'
          }
        ],
        tip: '複製羊桃莉必考題：A 羊給細胞核、B 羊給去核卵細胞、C 羊負責懷孕生出來，桃莉的長相跟性別會跟誰一樣？答案永遠是「提供細胞核的 A 羊」，因為遺傳物質 DNA 藏在細胞核裡！',
        diagramCaption: '圖解：基因轉殖三步驟——把人類胰島素基因植入細菌，就能快速大量製造救命藥物。',
        svg: `<svg viewBox="0 0 420 220" class="w-full h-auto" role="img" aria-label="基因轉殖細菌製造人類胰島素三步驟流程圖">
          <text x="210" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">基因轉殖範例：讓細菌幫人類生產胰島素</text>
          <rect x="12" y="42" width="116" height="114" rx="10" fill="#FFEDE3" stroke="#D97707"/>
          <text x="70" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">1. 取出基因</text>
          <rect x="36" y="80" width="68" height="24" rx="12" fill="#D97707"/>
          <text x="70" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">胰島素基因</text>
          <text x="70" y="132" text-anchor="middle" font-size="10" fill="#4D2600">從人類細胞切出</text>

          <text x="140" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="#005235">→</text>

          <rect x="152" y="42" width="116" height="114" rx="10" fill="#E9F3EA" stroke="#005235"/>
          <text x="210" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">2. 植入細菌</text>
          <circle cx="210" cy="100" r="22" fill="#FFFFFF" stroke="#005235" stroke-width="2.5"/>
          <path d="M210 78 A22 22 0 0 1 232 100" fill="none" stroke="#D97707" stroke-width="4.5"/>
          <text x="210" y="142" text-anchor="middle" font-size="10" fill="#2A5A3E">接進細菌 DNA 中</text>

          <text x="280" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="#005235">→</text>

          <rect x="292" y="42" width="116" height="114" rx="10" fill="#005235"/>
          <text x="350" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">3. 大量繁殖</text>
          <circle cx="330" cy="96" r="10" fill="#A5D4B3"/><circle cx="352" cy="90" r="10" fill="#A5D4B3"/><circle cx="372" cy="102" r="10" fill="#A5D4B3"/>
          <text x="350" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#E9F3EA">快速產出大量胰島素</text>

          <rect x="12" y="170" width="396" height="36" rx="8" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="210" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">複製羊記憶法：誰提供「細胞核」，生出來的複製羊就跟誰一模一樣！</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜人類 ABO 血型基因型與表現型對照',
        headers: ['血型（表現型）', '可能的基因型', '可產生的配子', '遺傳小秘密'],
        rows: [
          ['A 型', 'IᴬIᴬ 或 Iᴬi', 'Iᴬ 或 i', 'Iᴬ 對 i 為顯性'],
          ['B 型', 'IᴮIᴮ 或 Iᴮi', 'Iᴮ 或 i', 'Iᴮ 對 i 為顯性'],
          ['AB 型', 'IᴬIᴮ', 'Iᴬ 或 Iᴮ', 'Iᴬ 和 Iᴮ 勢均力敵（共同表現）'],
          ['O 型', 'ii', '只有 i', '兩個都是隱性基因 i 才會是 O 型']
        ]
      },
      {
        title: '速查表 2｜單基因遺傳 vs. 多基因遺傳比較',
        headers: ['比較項目', '單基因遺傳', '多基因遺傳'],
        rows: [
          ['控制基因數量', '1 對等位基因', '多對等位基因共同控制'],
          ['表現出來的樣子', '分類清楚、非此即彼（不連續）', '呈現高矮胖瘦漸層變化（連續性）'],
          ['常見例子', '單／雙眼皮、捲舌、ABO 血型', '身高、體重、膚色、智商']
        ]
      }
    ]
  },

  {
    id: 'u8',
    volume: 'vol2',
    code: '單元 08',
    grade: '第二冊 · 七年級下學期',
    title: '演化',
    description: '長頸鹿的脖子為什麼那麼長？恐龍跟三葉蟲誰比較老？動植物怎麼一步步從大海爬上陸地？這單元用演化樹跟地層時間軸帶你穿越 5 億年！',
    conceptCount: '4 大圖文重點',
    richSections: [
      {
        id: 'u8-s1',
        num: '重點 01',
        navLabel: '01 拉馬克 vs 達爾文',
        tag: '演化理論',
        title: '長頸鹿脖子為什麼變長？拉馬克錯在哪裡？達爾文怎麼說？',
        oneLiner: '不是生物「為了適應才變形」，而是族群原本就有長短差異，大自然負責「篩選」出最適合活下去的個體！',
        points: [
          {
            lead: '拉馬克《用進廢退說》— 錯在哪裡？',
            text: '拉馬克以為長頸鹿每天努力伸長脖子吃高樹葉，脖子越用越長，還會遺傳給小孩。<span class="kw-amber">錯誤點</span>：後天鍛鍊改變的是體細胞（像健身練出肌肉），<span class="kw-amber">不會遺傳給下一代</span>！'
          },
          {
            lead: '達爾文《天擇說》4 步驟（段考必考順序！）',
            text: '① <span class="kw">個體差異</span>（有性生殖＋突變讓大家天生不同，有長脖也有短脖）→ ② <span class="kw">過度繁殖</span>（生太多食物不夠）→ ③ <span class="kw">生存競爭</span> → ④ <span class="kw-amber">適者生存</span>（長脖吃得到樹葉活下來生小孩，短脖被淘汰！）。'
          },
          {
            lead: '人擇：人類當裁判挑選！',
            text: '如果篩選條件不是大自然，而是「人類依喜好挑選培育」（例如高產乳牛、各式品種寵物狗、大顆無籽西瓜），就叫 <span class="kw">人擇</span>，演化速度比天擇快很多！'
          }
        ],
        tip: '大考送分判斷：只要選項寫到「生物『為了適應環境』而主動長出某構造／改變基因」，100% 錯！變異都是隨機先發生的，環境只是事後淘汰不適合的！',
        diagramCaption: '圖解：左邊標出拉馬克學說的錯誤處；右邊拆解達爾文天擇說「個體差異 → 適者生存」的正確邏輯。',
        svg: `<svg viewBox="0 0 420 270" class="w-full h-auto" role="img" aria-label="拉馬克用進廢退說與達爾文天擇說對比圖">
          <!-- Lamarck -->
          <rect x="8" y="10" width="194" height="176" rx="10" fill="#FFF5F5" stroke="#E0B4B4"/>
          <text x="105" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#A62B2B">✕ 拉馬克（用進廢退）</text>
          <text x="105" y="64" text-anchor="middle" font-size="11" fill="#4A5550">以為原本脖子一樣短</text>
          <text x="105" y="88" text-anchor="middle" font-size="11" fill="#4A5550">↓ 天天努力拉長脖子</text>
          <text x="105" y="112" text-anchor="middle" font-size="11" fill="#4A5550">↓ 後天變長還遺傳下去</text>
          <rect x="22" y="132" width="166" height="42" rx="8" fill="#FFFFFF" stroke="#C94A4A"/>
          <text x="105" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#A62B2B">錯在：後天改變體細胞</text>
          <text x="105" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#A62B2B">並不會遺傳給下一代！</text>

          <!-- Darwin -->
          <rect x="216" y="10" width="196" height="176" rx="10" fill="#F2F9F3" stroke="#005235" stroke-width="1.6"/>
          <text x="314" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">✓ 達爾文（天擇說）</text>
          <text x="314" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">1. 原本就有長、短差異</text>
          <text x="314" y="88" text-anchor="middle" font-size="11" fill="#2A5A3E">2. 過度繁殖 → 3. 搶食物</text>
          <text x="314" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">4. 長脖吃到葉活下生子</text>
          <rect x="230" y="132" width="168" height="42" rx="8" fill="#E9F3EA"/>
          <text x="314" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#003823">先隨機變異 → 環境篩選</text>
          <text x="314" y="166" text-anchor="middle" font-size="10.5" fill="#2A5A3E">（長脖比例越來越高！）</text>

          <!-- Bottom 4 Steps -->
          <rect x="8" y="200" width="404" height="58" rx="10" fill="#FFEDE3" stroke="#D97707"/>
          <text x="210" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4D2600">天擇 4 步驟順序必背</text>
          <text x="210" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">個體差異 → 過度繁殖 → 生存競爭 → 適者生存</text>
        </svg>`
      },
      {
        id: 'u8-s2',
        num: '重點 02',
        navLabel: '02 化石與演化證據',
        tag: '演化證據',
        title: '我們怎麼知道億年前發生過什麼？沉積岩裡的化石日記！',
        oneLiner: '「化石」是演化最直接的鐵證，大多藏在沉積岩裡；在沒有翻轉的地層中，挖得越深年代越古老！',
        points: [
          {
            lead: '化石的 3 種常見樣貌',
            text: '① <span class="kw">遺骸化石</span>：硬邦邦的骨骼、牙齒、貝殼、植物細胞壁留下來。<br>② <span class="kw">生痕化石</span>：生物留下的足跡、爬痕、甚至恐龍便便（排遺物）！<br>③ <span class="kw-amber">活化石</span>：從遠古活到今天幾乎沒變的生物，必背三寶：<span class="kw-amber">銀杏、腔棘魚、鸚鵡螺</span>！'
          },
          {
            lead: '化石能告訴我們什麼秘密？（以「馬的演化」為例）',
            text: '從不同地層的馬化石，科學家還原出馬的演化史：體型 <span class="kw">由小變大</span>、前腳趾數 <span class="kw-amber">由四趾變單趾</span>（方便奔跑）、生活環境從 <span class="kw">叢林搬到草原</span>！'
          },
          {
            lead: '始祖鳥化石＆其他證據',
            text: '始祖鳥同時有爬蟲類的牙齒爪子和鳥類的羽毛，證明鳥類是由爬蟲類演化而來！除了化石，解剖學、胚胎發育與 DNA 分子比對也能幫我們找親戚。'
          }
        ],
        tip: '常考地層題：如果山壁上挖出海洋生物的珊瑚或貝類化石，代表「那塊高山在遠古時代曾經是一片大海」，後來才因為地殼抬升變成陸地！',
        diagramCaption: '圖解：沉積岩地層愈下層愈古老，右邊呈現馬從叢林四趾演化成草原單趾的經典歷程。',
        svg: `<svg viewBox="0 0 420 270" class="w-full h-auto" role="img" aria-label="沉積岩地層化石年代與馬的演化歷程圖">
          <!-- Left: Strata -->
          <rect x="10" y="12" width="218" height="246" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="119" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">沉積岩地層（越深越老！）</text>
          <!-- Layer 3: Cenozoic -->
          <rect x="24" y="48" width="190" height="58" rx="6" fill="#E9F3EA" stroke="#5D9E73"/>
          <text x="119" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">最上層（較晚）：新生代</text>
          <text x="119" y="92" text-anchor="middle" font-size="10.5" fill="#2A5A3E">鳥類、大型哺乳類、被子植物</text>
          <!-- Layer 2: Mesozoic -->
          <rect x="24" y="114" width="190" height="58" rx="6" fill="#FFEDE3" stroke="#D97707"/>
          <text x="119" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">中層：中生代</text>
          <text x="119" y="158" text-anchor="middle" font-size="10.5" fill="#7D4912">恐龍、菊石、裸子植物</text>
          <!-- Layer 1: Paleozoic -->
          <rect x="24" y="180" width="190" height="62" rx="6" fill="#E3DDD3" stroke="#7D6B5D"/>
          <text x="119" y="204" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4A3C31">最底層（最老）：古生代</text>
          <text x="119" y="224" text-anchor="middle" font-size="10.5" fill="#5E4F43">三葉蟲、魚、兩生、蘚苔蕨類</text>

          <!-- Right: Horse Evolution & Living Fossils -->
          <rect x="240" y="12" width="170" height="142" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="325" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">🐎 馬的演化史</text>
          <text x="256" y="64" font-size="11" font-weight="700" fill="#003823">體型：小 → 大</text>
          <text x="256" y="90" font-size="11" font-weight="700" fill="#904D00">腳趾：四趾 → 單趾</text>
          <text x="256" y="116" font-size="11" font-weight="700" fill="#1B5B7A">棲地：叢林 → 草原</text>
          <text x="325" y="140" text-anchor="middle" font-size="10" fill="#4A5550">（適合在空曠草原奔跑）</text>

          <rect x="240" y="166" width="170" height="92" rx="10" fill="#FFEDE3" stroke="#D97707"/>
          <text x="325" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">🌟 活化石三寶必背</text>
          <text x="325" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">銀杏・腔棘魚・鸚鵡螺</text>
          <text x="325" y="242" text-anchor="middle" font-size="10" fill="#7D4912">億年來外型幾乎沒變！</text>
        </svg>`
      },
      {
        id: 'u8-s3',
        num: '重點 03',
        navLabel: '03 三大地質年代',
        tag: '地層年代',
        title: '古生代、中生代、新生代：地球史 3 大時代誰當主角？',
        oneLiner: '用指標化石秒認時代：看到「三葉蟲」就是古生代、看到「恐龍跟菊石」就是中生代、「哺乳類跟鳥」稱霸新生代！',
        points: [
          {
            lead: '古生代（約 5.4 ～ 2.5 億年前）',
            text: '海洋熱鬧登場！指標化石是 <span class="kw">三葉蟲</span>，動物有魚類、兩生類、昆蟲；植物則是 <span class="kw">蘚苔與蕨類</span> 搶先登上陸地！'
          },
          {
            lead: '中生代（約 2.5 ～ 0.66 億年前）',
            text: '爬蟲類稱霸地球！指標化石是陸上的 <span class="kw-amber">恐龍</span> 和海裡的 <span class="kw-amber">菊石</span>；陸地植物主角換成 <span class="kw">裸子植物</span>（松、杉、蘇鐵）。'
          },
          {
            lead: '新生代（約 0.66 億年前 ～ 今天）',
            text: '恐龍滅絕後，<span class="kw">鳥類與大型哺乳類</span> 迅速崛起（人類也在這時代晚期出現！），植物換成會開花的 <span class="kw">被子植物</span> 稱霸世界！'
          }
        ],
        tip: '超好記配對口訣：「古（三葉蟲／蘚苔蕨）→ 中（恐龍菊石／裸子）→ 新（鳥哺乳／被子）」。看到某地層挖出菊石，就能推斷它跟恐龍活在同一個中生代！',
        diagramCaption: '圖解：橫跨 5.4 億年的三大地質年代時間軸，一次記牢代表動植物與指標化石。',
        svg: `<svg viewBox="0 0 420 220" class="w-full h-auto" role="img" aria-label="古生代中生代新生代時間軸與代表生物圖">
          <text x="210" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">三大地質年代時間軸（5.4 億年前 → 今日）</text>
          <!-- Paleozoic -->
          <rect x="10" y="42" width="128" height="164" rx="10" fill="#EFEBE4" stroke="#7D6B5D" stroke-width="1.6"/>
          <rect x="20" y="52" width="108" height="26" rx="6" fill="#6E5D4F"/>
          <text x="74" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">古生代</text>
          <text x="74" y="96" text-anchor="middle" font-size="10" fill="#5E4F43">5.4 ～ 2.5 億年前</text>
          <text x="74" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4A3C31">★ 三葉蟲</text>
          <text x="74" y="144" text-anchor="middle" font-size="10.5" fill="#4A3C31">魚・兩生・昆蟲</text>
          <text x="74" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#005235">植物：蘚苔、蕨類</text>

          <!-- Mesozoic -->
          <rect x="146" y="42" width="128" height="164" rx="10" fill="#FFEDE3" stroke="#D97707" stroke-width="1.6"/>
          <rect x="156" y="52" width="108" height="26" rx="6" fill="#904D00"/>
          <text x="210" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">中生代</text>
          <text x="210" y="96" text-anchor="middle" font-size="10" fill="#7D4912">2.5 ～ 0.66 億年前</text>
          <text x="210" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">★ 恐龍・菊石</text>
          <text x="210" y="144" text-anchor="middle" font-size="10.5" fill="#4D2600">爬蟲類大稱霸</text>
          <text x="210" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#005235">植物：裸子植物</text>

          <!-- Cenozoic -->
          <rect x="282" y="42" width="128" height="164" rx="10" fill="#E9F3EA" stroke="#005235" stroke-width="1.6"/>
          <rect x="292" y="52" width="108" height="26" rx="6" fill="#005235"/>
          <text x="346" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">新生代</text>
          <text x="346" y="96" text-anchor="middle" font-size="10" fill="#2A5A3E">0.66 億年前 ～ 今</text>
          <text x="346" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">★ 鳥・哺乳類</text>
          <text x="346" y="144" text-anchor="middle" font-size="10.5" fill="#003823">大型哺乳類＆人類</text>
          <text x="346" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#005235">植物：被子植物</text>
        </svg>`
      },
      {
        id: 'u8-s4',
        num: '重點 04',
        navLabel: '04 演化大趨勢與演化樹',
        tag: '演化脈絡',
        title: '誰先登陸？誰跟誰是近親？兩張演化樹秒懂順序！',
        oneLiner: '演化的總方向是「海洋→陸地、簡單→複雜、原核→真核」；記得鳥類和哺乳類是分別從「爬蟲類」分支出來的！',
        points: [
          {
            lead: '演化的 4 個大趨勢',
            text: '<span class="kw">單細胞 → 多細胞</span>、<span class="kw">簡單 → 複雜</span>、<span class="kw">原核生物 → 真核生物</span>、<span class="kw-amber">海洋 → 陸地</span>。'
          },
          {
            lead: '脊椎動物演化順序（注意最後分岔！）',
            text: '<span class="kw">魚類 → 兩生類 → 爬蟲類</span>，接著從古代爬蟲類 <span class="kw-amber">分別演化出「鳥類」和「哺乳類」</span>（不是鳥變成哺乳類喔！）。'
          },
          {
            lead: '植物登陸演化順序',
            text: '從水裡綠藻演變成：<span class="kw">蘚苔植物 → 蕨類植物 → 裸子植物 → 被子植物</span>（越後面越能適應乾燥陸地！）。'
          }
        ],
        tip: '超愛考陷阱題：「鳥類演化出哺乳類，對不對？」大錯特錯！鳥類和哺乳類是「平行兄弟」，兩者都是各自從古代「爬蟲類」分支演化出來的！',
        diagramCaption: '圖解：上方為脊椎動物演化分支樹（特別留意爬蟲類分出鳥與哺乳）；下方為植物登陸順序。',
        svg: `<svg viewBox="0 0 420 265" class="w-full h-auto" role="img" aria-label="脊椎動物與植物演化樹順序圖">
          <!-- Vertebrate Tree -->
          <rect x="8" y="10" width="404" height="126" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="22" y="32" font-size="12" font-weight="700" fill="#904D00">① 脊椎動物演化樹（爬蟲類分出兩支！）</text>
          <rect x="20" y="64" width="60" height="36" rx="8" fill="#EEF6FB" stroke="#3D85A8"/>
          <text x="50" y="87" text-anchor="middle" font-size="12" font-weight="700" fill="#1B5B7A">魚類</text>
          <text x="90" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">→</text>
          <rect x="100" y="64" width="66" height="36" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="133" y="87" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">兩生類</text>
          <text x="176" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">→</text>
          <rect x="186" y="64" width="68" height="36" rx="8" fill="#FFEDE3" stroke="#D97707" stroke-width="1.8"/>
          <text x="220" y="87" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">爬蟲類</text>
          <!-- Fork -->
          <path d="M254 82 L286 58 L302 58" fill="none" stroke="#904D00" stroke-width="2"/>
          <path d="M254 82 L286 106 L302 106" fill="none" stroke="#904D00" stroke-width="2"/>
          <rect x="304" y="42" width="92" height="32" rx="8" fill="#005235"/>
          <text x="350" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">🐦 鳥類</text>
          <rect x="304" y="90" width="92" height="32" rx="8" fill="#904D00"/>
          <text x="350" y="111" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">🦁 哺乳類</text>

          <!-- Plant Tree -->
          <rect x="8" y="148" width="404" height="106" rx="10" fill="#F2F9F3" stroke="#C8DFD0"/>
          <text x="22" y="170" font-size="12" font-weight="700" fill="#005235">② 植物登陸演化順序（愈往右愈耐乾旱！）</text>
          <rect x="18" y="188" width="76" height="44" rx="8" fill="#FFFFFF" stroke="#5D9E73"/>
          <text x="56" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">蘚苔植物</text>
          <text x="104" y="215" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>
          <rect x="114" y="188" width="76" height="44" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="152" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">蕨類植物</text>
          <text x="200" y="215" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>
          <rect x="210" y="188" width="80" height="44" rx="8" fill="#BFE0C8" stroke="#005235"/>
          <text x="250" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">裸子植物</text>
          <text x="300" y="215" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>
          <rect x="310" y="188" width="90" height="44" rx="8" fill="#005235"/>
          <text x="355" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">被子植物</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜三大地質年代代表動植物與指標化石',
        headers: ['地質年代', '距今時間', '指標化石與代表動物', '代表植物'],
        rows: [
          ['古生代', '約 5.4 ～ 2.5 億年前', '三葉蟲（指標）、魚類、兩生類、昆蟲', '蘚苔植物、蕨類植物'],
          ['中生代', '約 2.5 ～ 0.66 億年前', '菊石、恐龍（指標）等爬蟲類', '裸子植物'],
          ['新生代', '約 0.66 億年前 ～ 今日', '鳥類、大型哺乳類（人類晚期出現）', '被子植物']
        ]
      },
      {
        title: '速查表 2｜拉馬克、達爾文（天擇）與人擇比較',
        headers: ['學說／方式', '誰當篩選裁判？', '核心主張', '正誤與速度'],
        rows: [
          ['拉馬克用進廢退說', '生物自身努力', '器官越用越發達，且後天性狀可遺傳', '✕ 錯誤（後天體細胞變化不遺傳）'],
          ['達爾文天擇說', '大自然環境', '先有隨機個體差異，環境篩選適者生存', '✓ 正確（演化速度較緩慢）'],
          ['人擇', '人類的需求與喜好', '人類刻意挑選並繁殖特定品種（乳牛、寵物狗）', '✓ 可大幅加速物種性狀改變']
        ]
      }
    ]
  },

  {
    id: 'u9',
    volume: 'vol2',
    code: '單元 09',
    grade: '第二冊 · 七年級下學期',
    title: '生物圈的生物',
    description: '地球上幾百萬種生物怎麼幫它們取名字、分門別類？這單元帶你認識「界門綱目科屬種」、五界生物圖鑑，還會破解鯨魚、企鵝、海馬這些超愛考的分類陷阱！',
    conceptCount: '4 大圖文重點',
    richSections: [
      {
        id: 'u9-s1',
        num: '重點 01',
        navLabel: '01 學名二名法與分類階層',
        tag: '分類基礎',
        title: '全球通用的生物身分證：林奈二名法與「界門綱目科屬種」',
        oneLiner: '俗名常常雞同鴨講，所以用拉丁文「屬名＋種小名」統一叫法；分類階層愈往下（越接近種），親緣愈近、長得愈像！',
        points: [
          {
            lead: '林奈「拉丁文二名法」怎麼寫？',
            text: '學名由兩個字組成：<span class="kw">屬名</span>（名詞，<span class="kw-amber">首字母一定要大寫</span>）＋ <span class="kw">種小名</span>（形容詞，<span class="kw-amber">全部小寫</span>），寫的時候要用斜體或加底線（例如人類：<em>Homo sapiens</em>）。只要「屬名」相同，親緣關係就非常接近！'
          },
          {
            lead: '怎樣才算「同一種（同種）」生物？',
            text: '兩個條件缺一不可：① 自然狀態下能自由交配，而且 ② <span class="kw-amber">生下來的後代還要有生殖能力</span>！像馬跟驢生出的「騾」不能生育，所以馬和驢是不同種！'
          },
          {
            lead: '七大分類階層（由大到小必背！）',
            text: '<span class="kw">界 → 門 → 綱 → 目 → 科 → 屬 → 種</span>。越上面（界）範圍越大、包含生物越多、彼此越不像；越下面（種）範圍越小、長得越像！'
          }
        ],
        tip: '超常考判斷題：甲學名 <em>Canis lupus</em>（狼）、乙學名 <em>Canis familiaris</em>（狗）、丙學名 <em>Felis catus</em>（貓），誰跟誰親戚最近？看第一個字「屬名」！甲和乙都是 <em>Canis</em> 屬，親緣最近！',
        diagramCaption: '圖解：左邊拆解學名二名法書寫規則；右邊呈現「界門綱目科屬種」倒金字塔階層。',
        svg: `<svg viewBox="0 0 420 275" class="w-full h-auto" role="img" aria-label="林奈學名二名法結構與界門綱目科屬種七階層倒金字塔圖">
          <!-- Left: Binomial Name -->
          <rect x="8" y="10" width="192" height="254" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="104" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">林奈拉丁文二名法</text>
          <rect x="22" y="54" width="76" height="44" rx="8" fill="#E9F3EA" stroke="#005235" stroke-width="1.6"/>
          <text x="60" y="81" text-anchor="middle" font-size="15" font-style="italic" font-weight="700" fill="#003823">Homo</text>
          <rect x="106" y="54" width="80" height="44" rx="8" fill="#FFEDE3" stroke="#D97707" stroke-width="1.6"/>
          <text x="146" y="81" text-anchor="middle" font-size="15" font-style="italic" font-weight="700" fill="#904D00">sapiens</text>

          <text x="60" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">屬名（名詞）</text>
          <text x="60" y="140" text-anchor="middle" font-size="10" fill="#2A5A3E">首字必大寫！</text>
          <text x="146" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">種小名</text>
          <text x="146" y="140" text-anchor="middle" font-size="10" fill="#7D4912">全部都小寫！</text>

          <rect x="20" y="162" width="168" height="86" rx="8" fill="#F2F9F3"/>
          <text x="104" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">「同種」的黃金定義</text>
          <text x="104" y="206" text-anchor="middle" font-size="10.5" fill="#2A5A3E">① 能自然交配</text>
          <text x="104" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">② 後代有生殖能力！</text>

          <!-- Right: 7 Levels Inverted Pyramid -->
          <rect x="212" y="10" width="200" height="254" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="312" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">七大分類階層（大 → 小）</text>
          <rect x="228" y="46" width="168" height="22" rx="5" fill="#005235"/><text x="312" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">界（種類最多・最不像）</text>
          <rect x="240" y="73" width="144" height="22" rx="5" fill="#146344"/><text x="312" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">門</text>
          <rect x="252" y="100" width="120" height="22" rx="5" fill="#267A56"/><text x="312" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">綱</text>
          <rect x="264" y="127" width="96" height="22" rx="5" fill="#42916D"/><text x="312" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">目</text>
          <rect x="274" y="154" width="76" height="22" rx="5" fill="#63A886"/><text x="312" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">科</text>
          <rect x="284" y="181" width="56" height="22" rx="5" fill="#D97707"/><text x="312" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">屬</text>
          <rect x="292" y="208" width="40" height="22" rx="5" fill="#904D00"/><text x="312" y="223" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">種</text>
          <text x="312" y="250" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">愈往下：親緣愈近・相似度愈高！</text>
        </svg>`
      },
      {
        id: 'u9-s2',
        num: '重點 02',
        navLabel: '02 原核、原生與菌物界',
        tag: '微生物界',
        title: '微觀世界三巨頭：原核生物界、原生生物界、菌物界',
        oneLiner: '先看有沒有核膜抓出「原核生物」；真核裡單細胞雜牌軍丟進「原生生物」；有細胞壁卻不綠的分解者就是「菌物界」！',
        points: [
          {
            lead: '原核生物界：唯一「沒有核膜」的一界！',
            text: '全是單細胞、有細胞壁、DNA 直接散在細胞質裡。分兩大類：<span class="kw">細菌</span>（無葉綠體，像大腸桿菌）和 <span class="kw">藍綠菌</span>（有葉綠素，可以行光合作用！）。'
          },
          {
            lead: '原生生物界：最古老的真核「雜牌軍」',
            text: '大多是單細胞真核生物，分成 3 派：<br>• <span class="kw">藻類</span>：有葉綠體行光合作用（單細胞新月藻、多細胞昆布和紫菜！）。<br>• <span class="kw">原生動物</span>：會吃東西（變形蟲、草履蟲、瘧原蟲）。<br>• <span class="kw">原生菌類</span>：靠體外分解吸收（黏菌）。'
          },
          {
            lead: '菌物界（真菌）：森林裡的清道夫！',
            text: '真核、有細胞壁（幾丁質）但 <span class="kw-amber">沒有葉綠體</span>（不能行光合作用！）。多細胞的 <span class="kw">黴菌</span>（青黴可提煉抗生素）和 <span class="kw">蕈類</span>（香菇、木耳）都有菌絲；只有 <span class="kw-amber">酵母菌</span> 是單細胞、無菌絲（用來釀酒發酵麵包）！'
          }
        ],
        tip: '三大爆考陷阱：① 「病毒」只有蛋白質外殼＋DNA/RNA，不算細胞，所以「不屬於五界中的任何一界」！② 「昆布、石花菜」雖然很大片，但沒有真正根莖葉，屬於「原生生物界的藻類」，不是植物界！③ 「藍綠菌」屬於原核生物界，不叫藻類！',
        diagramCaption: '圖解：用「有沒有核膜、有沒有葉綠體」三步驟把原核、原生、菌物界一次分乾淨。',
        svg: `<svg viewBox="0 0 420 260" class="w-full h-auto" role="img" aria-label="原核生物界原生生物界與菌物界辨識圖鑑">
          <!-- Prokaryote -->
          <rect x="8" y="12" width="128" height="196" rx="10" fill="#EEF6FB" stroke="#3D85A8" stroke-width="1.6"/>
          <text x="72" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B5B7A">原核生物界</text>
          <rect x="20" y="46" width="104" height="22" rx="11" fill="#1B5B7A"/>
          <text x="72" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">✕ 沒有核膜！</text>
          <text x="72" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#133852">• 細菌</text>
          <text x="72" y="110" text-anchor="middle" font-size="10" fill="#3B6982">無葉綠體</text>
          <text x="72" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">• 藍綠菌</text>
          <text x="72" y="156" text-anchor="middle" font-size="10" fill="#2A5A3E">可行光合作用</text>
          <text x="72" y="192" text-anchor="middle" font-size="10" fill="#4A5550">全部都是單細胞</text>

          <!-- Protista -->
          <rect x="146" y="12" width="128" height="196" rx="10" fill="#E9F3EA" stroke="#005235" stroke-width="1.6"/>
          <text x="210" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">原生生物界</text>
          <rect x="158" y="46" width="104" height="22" rx="11" fill="#005235"/>
          <text x="210" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">✓ 真核（有核膜）</text>
          <text x="210" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">• 藻類（光合）</text>
          <text x="210" y="108" text-anchor="middle" font-size="9.5" fill="#2A5A3E">昆布、矽藻、新月藻</text>
          <text x="210" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">• 原生動物</text>
          <text x="210" y="150" text-anchor="middle" font-size="9.5" fill="#2A5A3E">草履蟲、變形蟲</text>
          <text x="210" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">• 原生菌類：黏菌</text>

          <!-- Fungi -->
          <rect x="284" y="12" width="128" height="196" rx="10" fill="#FFEDE3" stroke="#D97707" stroke-width="1.6"/>
          <text x="348" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="#904D00">菌物界（真菌）</text>
          <rect x="296" y="46" width="104" height="22" rx="11" fill="#904D00"/>
          <text x="348" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">✓ 真核・無葉綠體</text>
          <text x="348" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">• 黴菌（有菌絲）</text>
          <text x="348" y="108" text-anchor="middle" font-size="9.5" fill="#7D4912">青黴可做抗生素</text>
          <text x="348" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">• 蕈類（有菌絲）</text>
          <text x="348" y="150" text-anchor="middle" font-size="9.5" fill="#7D4912">香菇、木耳、靈芝</text>
          <text x="348" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">• 酵母菌（單細胞）</text>
          <text x="348" y="192" text-anchor="middle" font-size="9.5" fill="#7D3C3C">唯一沒有菌絲！</text>

          <rect x="8" y="218" width="404" height="32" rx="8" fill="#FFF5F5" stroke="#E0B4B4"/>
          <text x="210" y="239" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">⚠️ 提醒：「病毒」沒有細胞構造，不屬於五界中的任何一界！</text>
        </svg>`
      },
      {
        id: 'u9-s3',
        num: '重點 03',
        navLabel: '03 植物界四大類群',
        tag: '植物分類',
        title: '3 道問題秒分全世界的植物：蘚苔、蕨類、裸子、被子！',
        oneLiner: '依序問三個問題：「有維管束嗎？」「有種子嗎？」「有果實包住種子嗎？」馬上把四大植物分得清清楚楚！',
        points: [
          {
            lead: '1. 蘚苔植物（無維管束、矮矮貼地長）',
            text: '沒有真正的根莖葉也沒有維管束，靠擴散運水所以長不高，但有角質層可防水散失（代表：<span class="kw">地錢、土馬騌</span>）。'
          },
          {
            lead: '2. 蕨類植物（有維管束，但用「孢子」繁殖！）',
            text: '有真正根莖葉與維管束！辨識口訣：<span class="kw">幼葉捲曲</span>（像問號）、成熟葉為羽狀複葉、葉子背面長滿咖啡色的 <span class="kw-amber">孢子囊堆</span>（代表：腎蕨、山蘇、過貓）。'
          },
          {
            lead: '3. 裸子植物（有種子，沒果實、沒花！）',
            text: '用 <span class="kw-amber">毬果</span> 繁殖，種子直接「裸露」在毬果鱗片上沒被果實包起來！代表：<span class="kw">松、杉、柏、紅檜、蘇鐵、銀杏</span>。'
          },
          {
            lead: '4. 被子植物（開花植物！有花、有果實包種子）',
            text: '地球上種類最多的植物，分為兩大派：<br>• <span class="kw">單子葉</span>：1 枚子葉、平行脈、鬚根、莖維管束散生（玉米、水稻、百合、甘蔗）。<br>• <span class="kw-amber">雙子葉</span>：2 枚子葉、網狀脈、軸根、莖維管束環狀（榕樹、向日葵、黑板樹、玫瑰）。'
          }
        ],
        tip: '超常考誤區：松果（毬果）不是果實！裸子植物「不會開花也沒有果實」；另外，單子葉的花瓣數常是「3 的倍數」，雙子葉常是「4 或 5 的倍數」！',
        diagramCaption: '圖解：用三道「是／否」關卡，10 秒內把任何植物精準歸類到四大類群！',
        svg: `<svg viewBox="0 0 420 275" class="w-full h-auto" role="img" aria-label="植物界四大類群三關卡二分檢索圖">
          <text x="210" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">🌿 植物分類 3 關卡秒懂樹</text>
          <!-- Q1 -->
          <rect x="128" y="34" width="164" height="32" rx="16" fill="#005235"/>
          <text x="210" y="55" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">關卡 1：有維管束嗎？</text>
          <line x1="160" y1="66" x2="76" y2="96" stroke="#904D00" stroke-width="1.8"/>
          <line x1="260" y1="66" x2="292" y2="96" stroke="#005235" stroke-width="1.8"/>
          <text x="104" y="84" font-size="10.5" font-weight="700" fill="#A62B2B">無 ✕</text>
          <text x="292" y="84" font-size="10.5" font-weight="700" fill="#005235">有 ✓</text>

          <!-- Moss -->
          <rect x="14" y="96" width="116" height="52" rx="8" fill="#E9F3EA" stroke="#5D9E73"/>
          <text x="72" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">蘚苔植物</text>
          <text x="72" y="138" text-anchor="middle" font-size="10" fill="#2A5A3E">地錢、土馬騌</text>

          <!-- Q2 -->
          <rect x="206" y="96" width="174" height="32" rx="16" fill="#1B6B4A"/>
          <text x="293" y="117" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">關卡 2：有種子嗎？</text>
          <line x1="250" y1="128" x2="176" y2="158" stroke="#904D00" stroke-width="1.8"/>
          <line x1="330" y1="128" x2="342" y2="158" stroke="#005235" stroke-width="1.8"/>
          <text x="196" y="147" font-size="10.5" font-weight="700" fill="#A62B2B">無（孢子）</text>
          <text x="350" y="147" font-size="10.5" font-weight="700" fill="#005235">有 ✓</text>

          <!-- Fern -->
          <rect x="112" y="158" width="116" height="52" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="170" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">蕨類植物</text>
          <text x="170" y="200" text-anchor="middle" font-size="10" fill="#2A5A3E">幼葉捲・孢子囊堆</text>

          <!-- Q3 -->
          <rect x="248" y="158" width="160" height="32" rx="16" fill="#904D00"/>
          <text x="328" y="179" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">關卡 3：有果實嗎？</text>
          <line x1="296" y1="190" x2="264" y2="218" stroke="#904D00" stroke-width="1.8"/>
          <line x1="358" y1="190" x2="366" y2="218" stroke="#005235" stroke-width="1.8"/>

          <!-- Gymno & Angio -->
          <rect x="172" y="218" width="114" height="48" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="229" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">✕ 裸子植物</text>
          <text x="229" y="256" text-anchor="middle" font-size="10" fill="#4D2600">毬果：松杉柏銀杏</text>

          <rect x="296" y="218" width="114" height="48" rx="8" fill="#005235"/>
          <text x="353" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">✓ 被子植物</text>
          <text x="353" y="256" text-anchor="middle" font-size="10" fill="#E9F3EA">開花：單／雙子葉</text>
        </svg>`
      },
      {
        id: 'u9-s4',
        num: '重點 04',
        navLabel: '04 動物界分類圖鑑',
        tag: '動物分類',
        title: '無脊椎 6 大門 ＋ 脊椎動物 5 大綱（超多常考反例！）',
        oneLiner: '先看有沒有脊椎骨分兩大陣營；節肢動物種類最多，脊椎動物則要特別小心「住水裡的哺乳類跟不會飛的鳥」！',
        points: [
          {
            lead: '無脊椎動物 6 大常考門',
            text: '① <span class="kw">刺絲胞動物</span>：有刺絲胞捕食（水螅、水母、珊瑚、海葵）。<br>② <span class="kw">扁形動物</span>：身體扁平（渦蟲、絛蟲）。<br>③ <span class="kw">軟體動物</span>：身體柔軟常有殼（蝸牛、蛤蜊、烏賊、章魚）。<br>④ <span class="kw">環節動物</span>：身體一節節（蚯蚓、水蛭）。<br>⑤ <span class="kw-amber">節肢動物</span>：種類最多！有外骨骼＆分節附肢（昆蟲、蜘蛛、蝦、蟹）。<br>⑥ <span class="kw">棘皮動物</span>：全住海裡、體表有棘（海星、海膽、海參）。'
          },
          {
            lead: '脊椎動物 5 大綱（魚 → 兩生 → 爬蟲 → 鳥 → 哺乳）',
            text: '• <span class="kw">魚類</span>：用鰓呼吸、鰭游泳（鯊魚、海馬、彈塗魚）。<br>• <span class="kw">兩生類</span>：幼體鰓、成體肺＋濕皮膚（青蛙、蟾蜍、山椒魚）。<br>• <span class="kw">爬蟲類</span>：鱗片或骨板、陸生產卵（龜、蛇、蜥蜴、鱷魚）。<br>• <span class="kw">鳥類</span>：羽毛、恆溫、卵生（麻雀、企鵝、鴕鳥）。<br>• <span class="kw-amber">哺乳類</span>：毛髮、恆溫、哺乳（人、蝙蝠、鯨魚、海豚、鴨嘴獸、袋鼠）。'
          }
        ],
        tip: '段考「名字騙人」陷阱大全：① 鯨魚、海豚、蝙蝠、鴨嘴獸都是「哺乳類」（鴨嘴獸是會生蛋的哺乳類！）；② 企鵝、鴕鳥不會飛但有羽毛，是「鳥類」；③ 海馬、彈塗魚是「魚類」；④ 烏賊、章魚、鯨魚名字有魚卻都不是魚！',
        diagramCaption: '圖解：左邊速記無脊椎六大門；右邊速記脊椎五大綱，底部特別標出考試最愛騙人的生物！',
        svg: `<svg viewBox="0 0 420 295" class="w-full h-auto" role="img" aria-label="無脊椎六大門與脊椎五大綱動物分類圖鑑">
          <!-- Left: Invertebrates -->
          <rect x="8" y="10" width="196" height="222" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="106" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">無脊椎動物 6 大門</text>
          <text x="22" y="60" font-size="11" font-weight="700" fill="#4D2600">1. 刺絲胞：水螅・珊瑚・水母</text>
          <text x="22" y="86" font-size="11" font-weight="700" fill="#4D2600">2. 扁形：渦蟲・絛蟲</text>
          <text x="22" y="112" font-size="11" font-weight="700" fill="#4D2600">3. 軟體：蝸牛・烏賊・蛤蜊</text>
          <text x="22" y="138" font-size="11" font-weight="700" fill="#4D2600">4. 環節：蚯蚓・水蛭</text>
          <text x="22" y="164" font-size="11" font-weight="700" fill="#A62B2B">5. 節肢 ★：昆蟲・蝦・蜘蛛</text>
          <text x="36" y="180" font-size="9.5" fill="#7D3C3C">（種類最多・有外骨骼）</text>
          <text x="22" y="206" font-size="11" font-weight="700" fill="#4D2600">6. 棘皮：海星・海參・海膽</text>

          <!-- Right: Vertebrates -->
          <rect x="216" y="10" width="196" height="222" rx="10" fill="#F2F9F3" stroke="#005235"/>
          <text x="314" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">脊椎動物 5 大綱</text>
          <text x="230" y="62" font-size="11" font-weight="700" fill="#1B5B7A">🐟 魚類（外溫）：海馬・鯊</text>
          <text x="230" y="92" font-size="11" font-weight="700" fill="#005235">🐸 兩生（外溫）：蛙・山椒魚</text>
          <text x="230" y="122" font-size="11" font-weight="700" fill="#904D00">🐊 爬蟲（外溫）：龜・蛇・鱷</text>
          <text x="230" y="152" font-size="11" font-weight="700" fill="#003823">🐧 鳥類（內溫）：企鵝・麻雀</text>
          <text x="230" y="182" font-size="11" font-weight="700" fill="#A62B2B">🐋 哺乳（內溫）：鯨・蝙蝠</text>
          <text x="246" y="200" font-size="10" fill="#7D3C3C">鴨嘴獸（卵生哺乳！）</text>

          <!-- Bottom Trap Banner -->
          <rect x="8" y="244" width="404" height="40" rx="8" fill="#FFF5F5" stroke="#C94A4A"/>
          <text x="210" y="269" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">⚠️ 易混警報：鯨魚／蝙蝠＝哺乳類 ｜ 企鵝＝鳥類 ｜ 烏賊＝軟體動物</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜生物分類五界特徵總整理',
        headers: ['界別', '有核膜嗎？', '細胞壁與吃什麼？', '代表生物'],
        rows: [
          ['原核生物界', '✕ 無（原核）', '有壁；細菌異營、藍綠菌行光合作用', '大腸桿菌、藍綠菌'],
          ['原生生物界', '✓ 有（真核）', '藻類自營；原生動物與原生菌類異營', '昆布、矽藻、草履蟲、黏菌'],
          ['菌物界（真菌）', '✓ 有（真核）', '有壁、無葉綠體；分解吸收（異營）', '黴菌、香菇、酵母菌'],
          ['植物界', '✓ 有（真核）', '有壁、有葉綠體；光合作用（自營）', '土馬騌、腎蕨、松樹、榕樹'],
          ['動物界', '✓ 有（真核）', '無壁；攝食其他生物（異營）', '渦蟲、蚯蚓、蝴蝶、蛙、鯨魚']
        ]
      },
      {
        title: '速查表 2｜植物四大類群關鍵特徵對照',
        headers: ['植物類群', '維管束', '種子', '果實與花', '代表植物'],
        rows: [
          ['蘚苔植物', '✕ 無', '✕ 無（孢子）', '✕ 無', '地錢、土馬騌'],
          ['蕨類植物', '✓ 有', '✕ 無（孢子）', '✕ 無', '腎蕨、山蘇、過貓'],
          ['裸子植物', '✓ 有', '✓ 有（裸露）', '✕ 無（毬果）', '松、杉、柏、蘇鐵、銀杏'],
          ['被子植物', '✓ 有', '✓ 有（包在果內）', '✓ 有', '玉米、水稻、黑板樹、玫瑰']
        ]
      }
    ]
  },

  {
    id: 'u10',
    volume: 'vol2',
    code: '單元 10',
    grade: '第二冊 · 七年級下學期',
    title: '生物與環境',
    description: '生物之間是互助合作還是你死我活？為什麼食物鏈很少超過 5 層？酸雨、溫室效應、優養化跟生物放大又是怎麼發生的？最後一單元帶你用生態視角看地球！',
    conceptCount: '4 大圖文重點',
    richSections: [
      {
        id: 'u10-s1',
        num: '重點 01',
        navLabel: '01 族群群集與交互關係',
        tag: '族群群集',
        title: '族群、群集、生態系差在哪？生物間的 4 種相處模式',
        oneLiner: '同地同種叫「族群」，同地所有生物叫「群集」，再加上陽光空氣水等環境就變成「生態系」！',
        points: [
          {
            lead: '生態 4 階層（個體 → 族群 → 群集 → 生態系）',
            text: '• <span class="kw">族群</span>：住在同一地點的「同一種」生物（例：壽山上的台灣獼猴）。<span class="kw">出生、遷入</span> 讓族群變大；<span class="kw-amber">死亡、遷出</span> 讓族群變小。<br>• <span class="kw">群集</span>：同一地點的「所有」生物。<br>• <span class="kw-amber">生態系</span>：群集 ＋ 環境因子（陽光、空氣、水、溫度）。'
          },
          {
            lead: '生態系 3 大職業分工',
            text: '① <span class="kw">生產者</span>：能行光合作用自己做飯（植物、藻類、藍綠菌）。<br>② <span class="kw">消費者</span>：吃別人獲得養分（各種動物）。<br>③ <span class="kw-amber">分解者</span>：拆解遺體與糞便，把元素還給大自然（細菌、黴菌、香菇等真菌）。'
          },
          {
            lead: '生物間的 4 種相處關係',
            text: '• <span class="kw">互利共生（＋/＋）</span>：雙贏！像豆科植物與根瘤菌、小丑魚與海葵。<br>• <span class="kw">片利共生（＋/0）</span>：一方得利一方沒差（鮣魚搭鯊魚便車）。<br>• <span class="kw-amber">捕食／寄生（＋/－）</span>：一方賺一方虧（獅子吃斑馬、跳蚤吸狗血）。<br>• <span class="kw-amber">競爭（－/－）</span>：搶地盤搶食物，兩敗俱傷！'
          }
        ],
        tip: '常考判斷：「池塘裡所有的魚」算不算一個族群？不算！因為池塘裡可能有吳郭魚、鯉魚、大肚魚好多種魚，必須指定「同一種」（例如池塘裡所有的吳郭魚）才算族群！',
        diagramCaption: '圖解：左邊用同心圓秒分個體、族群、群集與生態系；右邊用符號速記四種交互關係。',
        svg: `<svg viewBox="0 0 420 260" class="w-full h-auto" role="img" aria-label="生態四階層同心圓與生物間四種交互關係圖">
          <!-- Left: Concentric Circles -->
          <rect x="8" y="10" width="204" height="240" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="110" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">生態階層（小 → 大）</text>
          <circle cx="110" cy="144" r="92" fill="#E9F3EA" stroke="#005235" stroke-width="1.6"/>
          <text x="110" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">生態系（生物＋環境）</text>
          <circle cx="110" cy="156" r="68" fill="#CBE5D1" stroke="#1B6B4A" stroke-width="1.4"/>
          <text x="110" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">群集（同地所有生物）</text>
          <circle cx="110" cy="168" r="46" fill="#9ACDA8" stroke="#005235" stroke-width="1.2"/>
          <text x="110" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">族群（同種）</text>
          <circle cx="110" cy="180" r="22" fill="#005235"/>
          <text x="110" y="185" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">個體</text>

          <!-- Right: 4 Interactions -->
          <rect x="224" y="10" width="188" height="240" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="318" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">生物間 4 種相處模式</text>

          <rect x="236" y="48" width="164" height="42" rx="8" fill="#E9F3EA"/>
          <text x="318" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">互利共生（＋ / ＋）</text>
          <text x="318" y="83" text-anchor="middle" font-size="10" fill="#2A5A3E">根瘤菌＆豆科植物</text>

          <rect x="236" y="98" width="164" height="42" rx="8" fill="#EEF6FB"/>
          <text x="318" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B5B7A">片利共生（＋ / 0）</text>
          <text x="318" y="133" text-anchor="middle" font-size="10" fill="#3B6982">鮣魚吸附鯊魚搭便車</text>

          <rect x="236" y="148" width="164" height="42" rx="8" fill="#FFEDE3"/>
          <text x="318" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">捕食・寄生（＋ / －）</text>
          <text x="318" y="183" text-anchor="middle" font-size="10" fill="#7D4912">獅吃斑馬・跳蚤吸狗血</text>

          <rect x="236" y="198" width="164" height="42" rx="8" fill="#FFF5F5"/>
          <text x="318" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#A62B2B">競爭（－ / －）</text>
          <text x="318" y="233" text-anchor="middle" font-size="10" fill="#7D3C3C">同棲地搶食物搶陽光</text>
        </svg>`
      },
      {
        id: 'u10-s2',
        num: '重點 02',
        navLabel: '02 能量塔與生物多樣性',
        tag: '能量與循環',
        title: '能量只能用一次（10% 定律），但碳跟水可以無限循環！',
        oneLiner: '能量每往上一層只傳遞 10%（其餘變熱能散掉），所以越高級的掠食者數量越少；生物多樣性越高，生態系越穩固！',
        points: [
          {
            lead: '食物鏈、食物網與「10% 能量金字塔」',
            text: '食物鏈的箭頭指向「吃它的人」（草 → 蝗蟲 → 青蛙 → 蛇）。能量沿食物鏈 <span class="kw-amber">單向流動、無法循環</span>，每往上一階約只有 <span class="kw-amber">10%</span> 被留下來，90% 以熱能散失！所以食物鏈通常不會超過 5 層！'
          },
          {
            lead: '物質可以循環再利用（水、碳、氮循環）',
            text: '跟能量相反！大氣中的二氧化碳靠 <span class="kw">光合作用</span> 進入生物體，再透過 <span class="kw">呼吸作用</span>、分解者分解與燃燒化石燃料回到大氣，周而復始！'
          },
          {
            lead: '生物多樣性的 3 個層次（由低到高）',
            text: '① <span class="kw">遺傳多樣性</span>（同種內基因不同，例如不同花色的瓢蟲）→ ② <span class="kw">物種多樣性</span>（種類越多越豐富）→ ③ <span class="kw">生態系多樣性</span>（森林、濕地、珊瑚礁等環境多樣）。多樣性愈高，食物網愈複雜，生態系愈穩定！'
          }
        ],
        tip: '大考送分題：食物網畫得愈複雜、生物種類愈多，當其中某一種生物突然減少時，其他動物還有替代食物可以吃，整個生態系就「越不容易崩潰、越穩定」！',
        diagramCaption: '圖解：每往上一層僅保留 10% 能量的金字塔結構，對比可循環的碳元素與三層生物多樣性。',
        svg: `<svg viewBox="0 0 420 270" class="w-full h-auto" role="img" aria-label="10%能量金字塔與生物多樣性三層次圖">
          <!-- Left: Energy Pyramid -->
          <rect x="8" y="10" width="234" height="250" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="125" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">能量金字塔（每階只留 10%）</text>
          <!-- Tier 4 -->
          <polygon points="125,52 98,92 152,92" fill="#C94A4A"/>
          <text x="125" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">0.1% 鷹</text>
          <!-- Tier 3 -->
          <polygon points="94,98 156,98 176,138 74,138" fill="#D97707"/>
          <text x="125" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">1% 次級（蛇／蛙）</text>
          <!-- Tier 2 -->
          <polygon points="70,144 180,144 202,184 48,184" fill="#5D9E73"/>
          <text x="125" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">10% 初級（蝗蟲）</text>
          <!-- Tier 1 -->
          <polygon points="44,190 206,190 228,230 22,230" fill="#005235"/>
          <text x="125" y="215" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">100% 生產者（綠色植物）</text>
          <text x="125" y="250" text-anchor="middle" font-size="10" fill="#A62B2B">90% 以熱能散失 → 能量單向不循環！</text>

          <!-- Right: Carbon & Biodiversity -->
          <rect x="254" y="10" width="158" height="114" rx="10" fill="#E9F3EA" stroke="#005235"/>
          <text x="333" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">♻️ 碳循環（可循環）</text>
          <text x="333" y="60" text-anchor="middle" font-size="10.5" fill="#005235">光合作用：吸收 CO₂</text>
          <text x="333" y="82" text-anchor="middle" font-size="10.5" fill="#904D00">呼吸・燃燒：放出 CO₂</text>
          <text x="333" y="106" text-anchor="middle" font-size="10" fill="#4A5550">分解者讓元素回歸土壤</text>

          <rect x="254" y="136" width="158" height="124" rx="10" fill="#FFEDE3" stroke="#D97707"/>
          <text x="333" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4D2600">🌍 生物多樣性 3 層</text>
          <text x="268" y="184" font-size="11" font-weight="700" fill="#904D00">1. 遺傳多樣性</text>
          <text x="268" y="206" font-size="11" font-weight="700" fill="#904D00">2. 物種多樣性</text>
          <text x="268" y="228" font-size="11" font-weight="700" fill="#904D00">3. 生態系多樣性</text>
          <text x="333" y="250" text-anchor="middle" font-size="10" fill="#005235">多樣性愈高＝愈穩定！</text>
        </svg>`
      },
      {
        id: 'u10-s3',
        num: '重點 03',
        navLabel: '03 水域與陸域生態系',
        tag: '生態系類型',
        title: '從沙漠到森林、從溪流到深海：全球 6 大生態系一次看懂',
        oneLiner: '陸域生態系看「年雨量」（少到多：沙漠→草原→森林）；水域生態系看「鹽度」（淡水低、海洋高、河口忽高忽低）！',
        points: [
          {
            lead: '水域生態系（看鹽度！）',
            text: '• <span class="kw">淡水生態系</span>（鹽度低）：湖泊、池塘、溪流。<br>• <span class="kw-amber">河口生態系</span>（鹽度變動超大！）：河流與大海交會處，住著超耐鹽的紅樹林水筆仔、招潮蟹與彈塗魚，養分超豐富。<br>• <span class="kw">海洋生態系</span>（鹽度高、面積最大）：淺海區陽光足（珊瑚礁多樣性爆表）；遠洋區靠表層浮游藻類當生產者。'
          },
          {
            lead: '陸域生態系（看年雨量：少 → 多！）',
            text: '• <span class="kw-amber">沙漠</span>（雨最少、日夜溫差大）：仙人掌葉變針狀、莖肥厚儲水。<br>• <span class="kw">草原</span>（雨適中）：以草本植物為主，適合羚羊、斑馬等大型草食動物奔跑。<br>• <span class="kw">森林</span>（雨最多）：樹木分層最複雜、生物多樣性最高！'
          }
        ],
        tip: '必考細節：河口生態系的生物（如水筆仔、招潮蟹）每天隨漲退潮承受劇烈的鹽度與水位變化，所以種類不算最多，但因為上游帶來滿滿有機養分，生物的「總數量」非常驚人！',
        diagramCaption: '圖解：上方依年雨量展示沙漠、草原、森林變化；下方展示淡水、河口與海洋的鹽度分布。',
        svg: `<svg viewBox="0 0 420 265" class="w-full h-auto" role="img" aria-label="陸域沙漠草原森林雨量變化與水域淡水河口海洋分布圖">
          <text x="14" y="22" font-size="12" font-weight="700" fill="#005235">① 陸域生態系（年雨量：少 ―――→ 多）</text>
          <rect x="10" y="34" width="126" height="92" rx="10" fill="#FFF3DC" stroke="#D97707"/>
          <text x="73" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#904D00">🌵 沙漠</text>
          <text x="73" y="80" text-anchor="middle" font-size="10.5" fill="#7D4912">雨量最少・溫差大</text>
          <text x="73" y="102" text-anchor="middle" font-size="10" fill="#4D2600">仙人掌・駱駝・蠍子</text>

          <rect x="147" y="34" width="126" height="92" rx="10" fill="#EDF5DE" stroke="#77A348"/>
          <text x="210" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3F6B1A">🦓 草原</text>
          <text x="210" y="80" text-anchor="middle" font-size="10.5" fill="#4A6828">雨量適中・草本為主</text>
          <text x="210" y="102" text-anchor="middle" font-size="10" fill="#2A3B18">斑馬・獅子・大象</text>

          <rect x="284" y="34" width="126" height="92" rx="10" fill="#D4EAD9" stroke="#005235"/>
          <text x="347" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">🌳 森林</text>
          <text x="347" y="80" text-anchor="middle" font-size="10.5" fill="#005235">雨量最多・層次複雜</text>
          <text x="347" y="102" text-anchor="middle" font-size="10" fill="#003823">生物多樣性最高！</text>

          <text x="14" y="154" font-size="12" font-weight="700" fill="#1B5B7A">② 水域生態系（看鹽度變化！）</text>
          <rect x="10" y="166" width="126" height="88" rx="10" fill="#EEF6FB" stroke="#6BB6E3"/>
          <text x="73" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#1B5B7A">🏞️ 淡水</text>
          <text x="73" y="212" text-anchor="middle" font-size="10.5" fill="#3B6982">鹽度低</text>
          <text x="73" y="232" text-anchor="middle" font-size="10" fill="#3B6982">溪流・湖泊・池塘</text>

          <rect x="147" y="166" width="126" height="88" rx="10" fill="#E3F2ED" stroke="#1B6B4A"/>
          <text x="210" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">🦀 河口</text>
          <text x="210" y="212" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">鹽度變動大！</text>
          <text x="210" y="232" text-anchor="middle" font-size="10" fill="#2A5A3E">水筆仔・招潮蟹</text>

          <rect x="284" y="166" width="126" height="88" rx="10" fill="#CFE6F5" stroke="#1B5B7A"/>
          <text x="347" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#133852">🐋 海洋</text>
          <text x="347" y="212" text-anchor="middle" font-size="10.5" fill="#1B5B7A">鹽度高・面積最大</text>
          <text x="347" y="232" text-anchor="middle" font-size="10" fill="#133852">淺海珊瑚礁・遠洋區</text>
        </svg>`
      },
      {
        id: 'u10-s4',
        num: '重點 04',
        navLabel: '04 環境汙染與保育',
        tag: '永續環境',
        title: '酸雨、溫室效應、優養化、生物放大：人類帶來的危機與保育',
        oneLiner: '重金屬和農藥吃進肚子排不掉，沿著食物鏈一路往上累積，越頂端的高級消費者（包含人類！）體內毒物濃度越高！',
        points: [
          {
            lead: '3 大空氣汙染危機（背清楚對應氣體！）',
            text: '① <span class="kw-amber">酸雨</span>：工廠汽車排放 <span class="kw">二氧化硫、二氧化氮</span> 溶入雨水。<br>② <span class="kw-amber">溫室效應／暖化</span>：<span class="kw">二氧化碳、甲烷</span> 過多把熱鎖在地球。<br>③ <span class="kw-amber">臭氧層破洞</span>：冷媒裡的 <span class="kw">氟氯碳化物（CFCs）</span> 破壞臭氧層，讓紫外線直射地面！'
          },
          {
            lead: '2 大水汙染危機（段考超高頻！）',
            text: '① <span class="kw">優養化</span>：含磷清潔劑或農田肥料排入湖泊 → 藻類瘋狂暴長 → 死亡腐爛耗光水中氧氣 → 魚蝦集體缺氧死亡！<br>② <span class="kw-amber">生物放大作用</span>：汞、鉛、DDT 等難分解毒物隨食物鏈向上累積，越高階消費者體內濃度越高！'
          },
          {
            lead: '國內外保育公約與行動',
            text: '國際三大公約：<span class="kw">生物多樣性公約</span>、<span class="kw">拉姆薩公約</span>（保護濕地）、<span class="kw">華盛頓公約</span>（禁止瀕危野生動植物買賣）。台灣訂有《野生動物保育法》，並設立自然保留區、保護區與國家公園（共 9 座）！'
          }
        ],
        tip: '超愛考陷阱：「臭氧層破洞是二氧化碳造成的嗎？」錯！二氧化碳造成「溫室效應」，破壞臭氧層的兇手是「氟氯碳化物」！另外，外來種（如福壽螺、小花蔓澤蘭、綠鬣蜥）因為在台灣沒有天敵，會嚴重破壞本土生態！',
        diagramCaption: '圖解：左邊呈現毒物沿食物鏈愈積愈濃的「生物放大作用」；右邊速查三大空汙兇手氣體。',
        svg: `<svg viewBox="0 0 420 270" class="w-full h-auto" role="img" aria-label="生物放大作用毒物累積與三大空氣汙染成因圖">
          <!-- Left: Biomagnification -->
          <rect x="8" y="10" width="212" height="250" rx="10" fill="#FFF5F5" stroke="#E0B4B4"/>
          <text x="114" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#A62B2B">☠️ 生物放大作用（毒物愈上愈濃）</text>
          <!-- Top: Eagle (Highest toxin) -->
          <rect x="26" y="48" width="176" height="40" rx="8" fill="#A62B2B"/>
          <text x="114" y="73" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">🦅 老鷹・人類（毒素最高！）</text>
          <text x="114" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">▲ 愈吃愈濃縮</text>
          <!-- Big Fish -->
          <rect x="46" y="110" width="136" height="36" rx="8" fill="#D96B43"/>
          <text x="114" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">🐟 大魚（濃度高）</text>
          <!-- Small Fish -->
          <rect x="66" y="156" width="96" height="34" rx="8" fill="#E6A15C"/>
          <text x="114" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4D2600">🐠 小魚（中）</text>
          <!-- Plankton -->
          <rect x="82" y="200" width="64" height="32" rx="8" fill="#F5D9B5"/>
          <text x="114" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="#4D2600">藻類（少）</text>
          <text x="114" y="250" text-anchor="middle" font-size="10" fill="#7D3C3C">例：重金屬汞、鉛、DDT 農藥</text>

          <!-- Right: 3 Air Pollutions -->
          <rect x="232" y="10" width="180" height="250" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="322" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">三大空汙兇手對照</text>

          <rect x="244" y="48" width="156" height="58" rx="8" fill="#FFEDE3"/>
          <text x="322" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">🌧️ 酸雨</text>
          <text x="322" y="92" text-anchor="middle" font-size="10.5" fill="#4D2600">二氧化硫・二氧化氮</text>

          <rect x="244" y="116" width="156" height="58" rx="8" fill="#FFF5F5"/>
          <text x="322" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#A62B2B">🌡️ 溫室效應</text>
          <text x="322" y="160" text-anchor="middle" font-size="10.5" fill="#7D3C3C">二氧化碳・甲烷</text>

          <rect x="244" y="184" width="156" height="62" rx="8" fill="#EEF6FB"/>
          <text x="322" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B5B7A">☀️ 臭氧層破洞</text>
          <text x="322" y="228" text-anchor="middle" font-size="10.5" fill="#3B6982">氟氯碳化物（CFCs）</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜水域與陸域主要生態系特徵比較',
        headers: ['分類', '生態系類型', '環境關鍵特徵', '代表環境與生物'],
        rows: [
          ['水域', '淡水生態系', '鹽度低、水體較小', '湖泊、池塘、溪流'],
          ['水域', '河口生態系', '河海交界、鹽度與水位變動大', '紅樹林水筆仔、招潮蟹、彈塗魚'],
          ['水域', '海洋生態系', '鹽度高、面積最廣（淺海＋遠洋）', '珊瑚礁、浮游藻類、鯨魚'],
          ['陸域', '沙漠生態系', '年雨量最少、日夜溫差大', '仙人掌、駱駝、夜行性動物'],
          ['陸域', '草原生態系', '年雨量適中、草本植物為主', '斑馬、羚羊、獅子'],
          ['陸域', '森林生態系', '年雨量最多、層次最複雜', '喬木灌木豐富，生物多樣性最高']
        ]
      },
      {
        title: '速查表 2｜常見環境汙染類型與兇手速查',
        headers: ['環境問題', '主要兇手／成因', '對生態的影響'],
        rows: [
          ['酸雨', '二氧化硫、二氧化氮', '酸化土壤與湖泊、傷害植物與建築'],
          ['溫室效應／暖化', '二氧化碳、甲烷過量', '冰川融化、海平面上升、極端氣候'],
          ['臭氧層破洞', '氟氯碳化物（CFCs）', '紫外線過量照射，增加皮膚癌風險'],
          ['水體優養化', '含磷清潔劑、肥料排入水域', '藻類暴增耗光氧氣，魚蝦大量死亡'],
          ['生物放大作用', '汞、鉛、DDT 等難分解毒物', '沿食物鏈累積，高階消費者體內最毒']
        ]
      }
    ]
  }
];
