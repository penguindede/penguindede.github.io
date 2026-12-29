window.CHAPTERS_VOL1 = [
  {
    id: 'u1',
    volume: 'vol1',
    code: '單元 01',
    grade: '第一冊 · 七年級上學期',
    title: '生命世界概觀',
    description: '從「什麼算是有生命？」開始，帶你看懂地球上生物住在哪裡、細胞長什麼樣子、養分怎麼進出細胞，以及怎麼用顯微鏡把微觀世界放大來看。',
    conceptCount: '5 大圖文重點',
    richSections: [
      {
        id: 'u1-s1',
        num: '重點 01',
        navLabel: '01 生命現象與生物圈',
        tag: '生命的世界',
        title: '怎麼判斷是不是生物？地球哪裡有生命？',
        oneLiner: '只要同時會「代謝、生長、感應、生殖」就是生物，牠們大多住在海平面上下各 1 萬公尺的薄薄範圍裡！',
        points: [
          {
            lead: '生物的 4 大共同特徵（生命現象）',
            text: '像石頭、水不會長大也不會生小孩，是非生物；真正的生物都有 <span class="kw">代謝</span>（合成或分解養分，像光合與呼吸作用）、<span class="kw">生長</span>（蝌蚪變青蛙）、<span class="kw">感應</span>（含羞草被摸到會閉起來）和 <span class="kw">生殖</span>（生出下一代）。'
          },
          {
            lead: '活下去必備 4 要素',
            text: '大部分生物都需要 <span class="kw">陽光、空氣、水、養分</span>。其中水佔了身體約 70%，是最重要的溶劑，還能幫忙調節體溫。'
          },
          {
            lead: '地球與生命的誕生',
            text: '地球約在 <span class="kw-amber">46 億年前</span> 形成，一開始表面像岩漿一樣炙熱；直到約 <span class="kw-amber">30 多億年前</span>，最初的生命才在海洋裡誕生，後來出現會行光合作用的生物，地球才開始有氧氣和臭氧層。'
          },
          {
            lead: '生物圈有多大？',
            text: '地球上所有生物居住的範圍叫做 <span class="kw">生物圈</span>，大約是海平面往上 10,000 公尺、往下 10,000 公尺（總共 <span class="kw-amber">20 公里</span>）。如果把地球比喻成一顆蘋果，生物圈就只有薄薄的一層果皮而已！'
          }
        ],
        tip: '捕蟲植物（像毛氈苔、豬籠草）抓昆蟲只是為了「補充含氮養分」，它們平常還是靠光合作用自己製造養分喔！另外，深海雖然完全沒陽光，但靠海底熱泉一樣有特殊生物生存。',
        diagramCaption: '圖解：海平面附近陽光充足、溫度適中，生物最密集；太高空或太深海環境嚴苛，生物量會大幅減少。',
        svg: `<svg viewBox="0 0 420 330" class="w-full h-auto" role="img" aria-label="生物圈範圍與四大生命現象圖解">
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#D7ECF7"/>
              <stop offset="100%" stop-color="#F2F9FC"/>
            </linearGradient>
            <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#9BD3EC"/>
              <stop offset="45%" stop-color="#4B96BD"/>
              <stop offset="100%" stop-color="#1E5270"/>
            </linearGradient>
          </defs>
          <rect x="14" y="16" width="290" height="106" rx="8" fill="url(#skyGrad)" stroke="#C2DCE8"/>
          <text x="28" y="42" font-size="13" font-weight="700" fill="#1C4E69">大氣層低層（高空 10,000 公尺）</text>
          <text x="28" y="64" font-size="11.5" fill="#3B6982">空氣稀薄、溫度低 → 生物少</text>
          <circle cx="272" cy="44" r="14" fill="#F5B041" opacity="0.9"/>
          <path d="M210 92 Q218 80 230 84 Q240 76 252 86 Q262 86 262 96 L206 96 Z" fill="#FFFFFF" opacity="0.9"/>
          <rect x="14" y="122" width="290" height="148" rx="8" fill="url(#seaGrad)"/>
          <path d="M14 148 L14 116 Q58 90 108 110 Q145 122 170 122 L170 148 Z" fill="#5D9E73"/>
          <path d="M14 126 Q60 104 112 118 Q145 125 168 126 L168 148 L14 148 Z" fill="#3B7D54" opacity="0.45"/>
          <line x1="14" y1="122" x2="314" y2="122" stroke="#005235" stroke-width="2" stroke-dasharray="5 4"/>
          <rect x="26" y="129" width="166" height="26" rx="6" fill="#FFFFFF" opacity="0.94"/>
          <text x="36" y="146" font-size="12" font-weight="700" fill="#005235">海平面附近：生物最豐富！</text>
          <line x1="14" y1="184" x2="304" y2="184" stroke="#FFFFFF" stroke-opacity="0.45" stroke-dasharray="4 4"/>
          <text x="28" y="175" font-size="11.5" font-weight="600" fill="#0D3B52">淺海 200 公尺內：光線足，綠藻與魚群多</text>
          <text x="28" y="218" font-size="12" font-weight="700" fill="#FFFFFF">深海（深達 10,000 公尺）</text>
          <text x="28" y="240" font-size="11.5" fill="#DCEEF7">沒陽光、水壓超大 → 少數特殊生物</text>
          <path d="M318 20 L330 20 L330 266 L318 266" fill="none" stroke="#904D00" stroke-width="2"/>
          <line x1="330" y1="143" x2="340" y2="143" stroke="#904D00" stroke-width="2"/>
          <rect x="342" y="102" width="70" height="82" rx="8" fill="#FFEDE3" stroke="#D97707" stroke-width="1.2"/>
          <text x="377" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">上下各</text>
          <text x="377" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">10,000m</text>
          <line x1="352" y1="154" x2="402" y2="154" stroke="#D97707" stroke-opacity="0.45"/>
          <text x="377" y="173" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">共 20 公里</text>
          <text x="14" y="294" font-size="11.5" font-weight="700" fill="#4A5550">4 大生命現象：</text>
          <rect x="108" y="279" width="66" height="24" rx="12" fill="#E9F3EA" stroke="#005235" stroke-opacity="0.35"/>
          <text x="141" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">代謝</text>
          <rect x="182" y="279" width="66" height="24" rx="12" fill="#E9F3EA" stroke="#005235" stroke-opacity="0.35"/>
          <text x="215" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">生長</text>
          <rect x="256" y="279" width="66" height="24" rx="12" fill="#E9F3EA" stroke="#005235" stroke-opacity="0.35"/>
          <text x="289" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">感應</text>
          <rect x="330" y="279" width="66" height="24" rx="12" fill="#E9F3EA" stroke="#005235" stroke-opacity="0.35"/>
          <text x="363" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">生殖</text>
        </svg>`
      },
      {
        id: 'u1-s2',
        num: '重點 02',
        navLabel: '02 細胞發現與構造',
        tag: '細胞結構',
        title: '生物的最小積木：細胞是怎麼被發現的？裡面有什麼？',
        oneLiner: '所有生物都是細胞組成的；把細胞想像成一座「小工廠」，動植物都有基本配備，植物則多了一道厚城牆（細胞壁）和太陽能板（葉綠體）！',
        points: [
          {
            lead: '細胞的發現故事',
            text: '英國科學家 <span class="kw">虎克</span> 用自製顯微鏡看「軟木栓薄片」，看到一堆像蜂窩的小格子，便把它命名為「細胞」（其實他看到的是 <span class="kw-amber">死細胞的細胞壁</span>）。後來由 <span class="kw">許旺、許來登</span> 提出「細胞學說」：細胞是構成生物體的基本單位。'
          },
          {
            lead: '動植物都有的 5 個基本配備',
            text: '① <span class="kw">細胞膜</span>：工廠大門，決定誰能進出。<br>② <span class="kw">細胞質</span>：廠房空間，許多化學反應在這裡發生。<br>③ <span class="kw">細胞核</span>：大老闆辦公室，裡面有 DNA 控制大小事。<br>④ <span class="kw">粒線體</span>：發電廠，行呼吸作用產生能量。<br>⑤ <span class="kw">液胞</span>：倉庫，放水分與養分（動物小而多，植物大而少）。'
          },
          {
            lead: '植物細胞的專屬配備',
            text: '多了堅硬的 <span class="kw">細胞壁</span>（像保護殼，幫忙支撐形狀，但「不能」控制物質進出），以及綠色細胞才有的 <span class="kw">葉綠體</span>（行光合作用製造養分）。'
          },
          {
            lead: '細胞長相決定它的工作',
            text: '表皮細胞扁平緊密 → 負責 <span class="kw">保護</span>；肌肉細胞細長 → 方便 <span class="kw">收縮運動</span>；神經細胞有很多突起 → 快速 <span class="kw">傳遞訊息</span>；紅血球雙凹圓盤狀 → 有效率 <span class="kw">運送氧氣</span>。'
          }
        ],
        tip: '兩個超愛考的陷阱：① 發現細胞的是「虎克」，但提出細胞學說的是「許旺、許來登」！② 不是所有植物細胞都有葉綠體喔（例如「葉的表皮細胞」和「根部細胞」就沒有葉綠體，保衛細胞跟葉肉細胞才有）。',
        diagramCaption: '圖解：左邊動物細胞外型圓軟；右邊植物細胞外圈多了厚實的細胞壁、綠色葉綠體與超大的中央液胞。',
        svg: `<svg viewBox="0 0 420 310" class="w-full h-auto" role="img" aria-label="動物細胞與植物細胞構造對照圖">
          <rect x="8" y="10" width="196" height="248" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="106" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#904D00">動物細胞</text>
          <ellipse cx="106" cy="136" rx="68" ry="56" fill="#FFF2E6" stroke="#904D00" stroke-width="2.5"/>
          <circle cx="106" cy="134" r="20" fill="#D9A7C7" stroke="#7A4969" stroke-width="1.8"/>
          <circle cx="106" cy="134" r="7" fill="#7A4969"/>
          <ellipse cx="68" cy="116" rx="11" ry="6" transform="rotate(-25 68 116)" fill="#E67E22" stroke="#904D00" stroke-width="1.2"/>
          <ellipse cx="140" cy="156" rx="11" ry="6" transform="rotate(20 140 156)" fill="#E67E22" stroke="#904D00" stroke-width="1.2"/>
          <circle cx="76" cy="162" r="7" fill="#B6DDF0" stroke="#4B8BA8" stroke-width="1.2"/>
          <circle cx="140" cy="112" r="6" fill="#B6DDF0" stroke="#4B8BA8" stroke-width="1.2"/>
          <text x="20" y="72" font-size="11" font-weight="600" fill="#904D00">細胞膜</text>
          <line x1="56" y1="69" x2="72" y2="85" stroke="#904D00" stroke-width="1.2"/>
          <text x="148" y="72" font-size="11" font-weight="600" fill="#7A4969">細胞核</text>
          <line x1="146" y1="74" x2="119" y2="118" stroke="#7A4969" stroke-width="1.2"/>
          <text x="18" y="214" font-size="11" font-weight="600" fill="#4B8BA8">小液胞</text>
          <line x1="54" y1="205" x2="72" y2="169" stroke="#4B8BA8" stroke-width="1.2"/>
          <text x="132" y="214" font-size="11" font-weight="600" fill="#B85D0B">粒線體</text>
          <line x1="144" y1="202" x2="140" y2="164" stroke="#B85D0B" stroke-width="1.2"/>
          <text x="106" y="242" text-anchor="middle" font-size="11" fill="#6B726E">無細胞壁・無葉綠體</text>

          <rect x="216" y="10" width="196" height="248" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="314" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#005235">植物細胞</text>
          <rect x="242" y="74" width="144" height="122" rx="16" fill="#D4EAD9" stroke="#005235" stroke-width="4.5"/>
          <rect x="250" y="82" width="128" height="106" rx="11" fill="#F3FAF4" stroke="#1B6B4A" stroke-width="1.6"/>
          <rect x="278" y="106" width="76" height="58" rx="16" fill="#C2E4F5" stroke="#3D85A8" stroke-width="1.6"/>
          <text x="316" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="#1B5B7A">大液胞</text>
          <circle cx="268" cy="108" r="13" fill="#D9A7C7" stroke="#7A4969" stroke-width="1.6"/>
          <circle cx="268" cy="108" r="4.5" fill="#7A4969"/>
          <ellipse cx="358" cy="100" rx="12" ry="6.5" transform="rotate(20 358 100)" fill="#2E8B57" stroke="#005235" stroke-width="1.2"/>
          <ellipse cx="272" cy="170" rx="12" ry="6.5" transform="rotate(-15 272 170)" fill="#2E8B57" stroke="#005235" stroke-width="1.2"/>
          <ellipse cx="354" cy="172" rx="12" ry="6.5" transform="rotate(-25 354 172)" fill="#2E8B57" stroke="#005235" stroke-width="1.2"/>
          <ellipse cx="322" cy="94" rx="9" ry="5" fill="#E67E22" stroke="#904D00" stroke-width="1.1"/>
          <text x="224" y="64" font-size="11" font-weight="700" fill="#005235">細胞壁 ★</text>
          <line x1="256" y1="68" x2="262" y2="75" stroke="#005235" stroke-width="1.3"/>
          <text x="342" y="64" font-size="11" font-weight="700" fill="#1E7B46">葉綠體 ★</text>
          <line x1="364" y1="68" x2="360" y2="93" stroke="#1E7B46" stroke-width="1.3"/>
          <text x="314" y="218" text-anchor="middle" font-size="11" font-weight="600" fill="#005235">形狀固定・可行光合作用</text>
          <text x="314" y="242" text-anchor="middle" font-size="11" fill="#4A6858">★ 為植物特有構造</text>

          <rect x="8" y="268" width="404" height="32" rx="8" fill="#E9F3EA"/>
          <text x="210" y="288" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">共同基本構造：細胞膜 ＋ 細胞質 ＋ 細胞核（含 DNA）＋ 粒線體</text>
        </svg>`
      },
      {
        id: 'u1-s3',
        num: '重點 03',
        navLabel: '03 物質進出細胞',
        tag: '擴散與滲透',
        title: '細胞膜的門禁管理：養分跟水怎麼進出細胞？',
        oneLiner: '細胞膜就像大樓警衛：小氣體直接走過去，葡萄糖要刷卡走通道，大塊頭澱粉直接被擋在門外！',
        points: [
          {
            lead: '擴散作用＝自然往人少的地方散開',
            text: '物質會自然從 <span class="kw">高濃度往低濃度</span> 移動，最後均勻分布（像把紅墨水滴進清水、或在客廳聞到廚房烤肉香），完全 <span class="kw-amber">不需要消耗能量</span>。'
          },
          {
            lead: '3 種物質過細胞膜的待遇不同',
            text: '① <span class="kw">直接通過（簡單擴散）</span>：氧氣、二氧化碳、水。<br>② <span class="kw">走特殊蛋白質通道（便利性擴散）</span>：葡萄糖、胺基酸、礦物質。<br>③ <span class="kw-amber">無法通過</span>：澱粉、蛋白質等大分子，必須先消化分解成小分子才能進去！'
          },
          {
            lead: '滲透作用＝水分子專屬的擴散',
            text: '水分子通過細胞膜的現象叫做 <span class="kw">滲透作用</span>。水永遠從「水多（濃度低）」跑到「水少（濃度高）」。像用鹽醃高麗菜時，菜細胞裡的水往外跑，菜就會軟掉脫水！'
          },
          {
            lead: '泡在清水裡，紅血球跟植物細胞命運大不同',
            text: '把紅血球放進清水，水狂衝進去會 <span class="kw-amber">脹破</span>；但植物細胞外面有堅硬的 <span class="kw">細胞壁</span> 撐住，只會變得飽滿膨脹，不會破掉！'
          }
        ],
        tip: '考題常問：「植物有細胞壁，所以靠細胞壁控制物質進出？」錯！細胞壁只負責保護與支撐，控制物質進出永遠是「細胞膜」的工作。另外，海邊農田不能直接引海水灌溉，因為海水濃度太高會讓植物根部脫水枯死！',
        diagramCaption: '圖解：上半部為細胞膜三種通關規則；下半部為紅血球與植物細胞放入清水後的滲透結果對比。',
        svg: `<svg viewBox="0 0 420 330" class="w-full h-auto" role="img" aria-label="細胞膜物質進出與滲透作用圖解">
          <text x="14" y="22" font-size="12.5" font-weight="700" fill="#005235">① 細胞膜的 3 種通關規則</text>
          <text x="396" y="22" text-anchor="end" font-size="11" fill="#6B726E">細胞外 ↓ 細胞內</text>
          <rect x="14" y="76" width="392" height="24" rx="10" fill="#F0D9BE" stroke="#C28B4E" stroke-width="1.8"/>
          <text x="210" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#6E4212" opacity="0.65">細 胞 膜</text>

          <circle cx="58" cy="48" r="7" fill="#2E8B57"/>
          <circle cx="76" cy="54" r="6" fill="#4BA3C7"/>
          <line x1="67" y1="60" x2="67" y2="122" stroke="#005235" stroke-width="2.5"/>
          <polygon points="61,118 73,118 67,128" fill="#005235"/>
          <text x="67" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">O₂・CO₂・水</text>
          <text x="67" y="160" text-anchor="middle" font-size="10.5" fill="#4A5550">直接通過（簡單擴散）</text>

          <rect x="190" y="70" width="40" height="36" rx="8" fill="#1B6B4A" stroke="#003823" stroke-width="1.5"/>
          <rect x="203" y="70" width="14" height="36" fill="#E9F3EA"/>
          <polygon points="210,41 218,53 202,53" fill="#D97707"/>
          <line x1="210" y1="56" x2="210" y2="122" stroke="#D97707" stroke-width="2.5"/>
          <polygon points="204,118 216,118 210,128" fill="#D97707"/>
          <text x="210" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">葡萄糖・胺基酸</text>
          <text x="210" y="160" text-anchor="middle" font-size="10.5" fill="#4A5550">走蛋白質通道</text>

          <rect x="326" y="38" width="48" height="24" rx="12" fill="#C94A4A"/>
          <text x="350" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">大分子</text>
          <line x1="350" y1="63" x2="350" y2="73" stroke="#C94A4A" stroke-width="2"/>
          <text x="350" y="122" text-anchor="middle" font-size="16" font-weight="700" fill="#C94A4A">✕</text>
          <text x="350" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#A62B2B">澱粉・蛋白質</text>
          <text x="350" y="160" text-anchor="middle" font-size="10.5" fill="#4A5550">太大無法通過</text>

          <line x1="14" y1="176" x2="406" y2="176" stroke="#E2DFD5" stroke-width="1.2"/>

          <text x="14" y="198" font-size="12.5" font-weight="700" fill="#005235">② 滲透作用：放進「清水」會發生什麼事？</text>
          <rect x="14" y="210" width="190" height="108" rx="10" fill="#FFF5F5" stroke="#E8C2C2"/>
          <text x="109" y="230" text-anchor="middle" font-size="12" font-weight="700" fill="#A62B2B">紅血球（無細胞壁）</text>
          <circle cx="72" cy="266" r="18" fill="#E05A5A" stroke="#A62B2B" stroke-width="1.8"/>
          <text x="72" y="270" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">水進</text>
          <text x="108" y="271" text-anchor="middle" font-size="15" font-weight="700" fill="#A62B2B">→</text>
          <circle cx="148" cy="266" r="22" fill="#F7C5C5" stroke="#A62B2B" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="148" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">脹破！</text>
          <text x="109" y="306" text-anchor="middle" font-size="10.5" fill="#7D3C3C">吸水過多直接破裂</text>

          <rect x="216" y="210" width="190" height="108" rx="10" fill="#F2F9F3" stroke="#BCDAC4"/>
          <text x="311" y="230" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">植物細胞（有細胞壁）</text>
          <rect x="242" y="248" width="42" height="36" rx="8" fill="#D4EAD9" stroke="#005235" stroke-width="3"/>
          <text x="263" y="270" text-anchor="middle" font-size="10" font-weight="700" fill="#003823">水進</text>
          <text x="305" y="271" text-anchor="middle" font-size="15" font-weight="700" fill="#005235">→</text>
          <rect x="326" y="245" width="48" height="42" rx="10" fill="#9BD3EC" stroke="#005235" stroke-width="3.5"/>
          <text x="350" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">變飽滿</text>
          <text x="311" y="306" text-anchor="middle" font-size="10.5" fill="#2A5A3E">有細胞壁擋住，不會破！</text>
        </svg>`
      },
      {
        id: 'u1-s4',
        num: '重點 04',
        navLabel: '04 生物體組成層次',
        tag: '組織階層',
        title: '一顆細胞怎麼變成人或大樹？生物體的組成層次',
        oneLiner: '動植物都像疊樂高積木一樣一層層組起來，最大的差別就是：動物有「器官系統」，植物沒有！',
        points: [
          {
            lead: '單細胞生物 vs. 多細胞生物',
            text: '<span class="kw">單細胞生物</span> 整個身體就只有 1 顆細胞（像變形蟲、草履蟲、細菌、酵母菌），一顆細胞要自己包辦吃喝拉撒所有事，所以單一細胞功能很複雜；<span class="kw">多細胞生物</span> 細胞多、有分工合作，每種細胞專心做好一件事。'
          },
          {
            lead: '動物的 5 個層次',
            text: '由小到大依序是：<span class="kw">細胞 → 組織 → 器官 → 器官系統 → 個體</span>。例如：肌肉細胞 → 肌肉組織 → 胃（器官）→ 消化系統（器官系統）→ 一整個人！'
          },
          {
            lead: '植物只有 4 個層次（少一階！）',
            text: '植物 <span class="kw-amber">沒有「器官系統」</span> 這個層次！順序是：<span class="kw">細胞 → 組織 → 器官 → 個體</span>。'
          },
          {
            lead: '植物的器官分兩大類（段考超愛考！）',
            text: '負責長大活命的叫 <span class="kw">營養器官</span>：<span class="kw">根、莖、葉</span>；負責傳宗接代的叫 <span class="kw-amber">生殖器官</span>：<span class="kw-amber">花、果實、種子</span>（像是花生米、綠豆、西瓜都是生殖器官喔！）。'
          }
        ],
        tip: '超常考判斷題：① 血液屬於「組織」（結締組織），不是器官！② 超商賣的一顆生雞蛋，整個蛋其實是「器官」層次，裡面未受精的蛋黃才是一個大細胞。③ 葉脈裡的「維管束」是輸導組織，不是器官喔！',
        diagramCaption: '圖解：對比動物 5 層與植物 4 層結構，記住植物直接從「器官」跳到「個體」，沒有器官系統。',
        svg: `<svg viewBox="0 0 420 300" class="w-full h-auto" role="img" aria-label="動物與植物生物體組成層次流程圖">
          <rect x="10" y="12" width="400" height="106" rx="10" fill="#FFFDF9" stroke="#E5DDD0"/>
          <text x="24" y="34" font-size="12.5" font-weight="700" fill="#904D00">動物組成（5 個層次）</text>
          <rect x="20" y="48" width="60" height="54" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="50" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4D2600">細胞</text>
          <text x="50" y="91" text-anchor="middle" font-size="10" fill="#7D4912">肌肉細胞</text>
          <text x="89" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">→</text>

          <rect x="98" y="48" width="60" height="54" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="128" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4D2600">組織</text>
          <text x="128" y="91" text-anchor="middle" font-size="10" fill="#7D4912">肌肉組織</text>
          <text x="167" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">→</text>

          <rect x="176" y="48" width="60" height="54" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="206" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4D2600">器官</text>
          <text x="206" y="91" text-anchor="middle" font-size="10" fill="#7D4912">胃、心臟</text>
          <text x="245" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">→</text>

          <rect x="254" y="48" width="70" height="54" rx="8" fill="#904D00"/>
          <text x="289" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">器官系統</text>
          <text x="289" y="91" text-anchor="middle" font-size="10" fill="#FFEDE3">消化系統</text>
          <text x="333" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">→</text>

          <rect x="342" y="48" width="58" height="54" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="371" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4D2600">個體</text>
          <text x="371" y="91" text-anchor="middle" font-size="10" fill="#7D4912">一個人</text>

          <rect x="10" y="130" width="400" height="106" rx="10" fill="#F7FCF8" stroke="#C8DFD0"/>
          <text x="24" y="152" font-size="12.5" font-weight="700" fill="#005235">植物組成（4 個層次，沒有器官系統！）</text>

          <rect x="20" y="166" width="60" height="54" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="50" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">細胞</text>
          <text x="50" y="209" text-anchor="middle" font-size="10" fill="#2A5A3E">表皮細胞</text>
          <text x="89" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="98" y="166" width="60" height="54" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="128" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">組織</text>
          <text x="128" y="209" text-anchor="middle" font-size="10" fill="#2A5A3E">維管束</text>
          <text x="167" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="176" y="166" width="60" height="54" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="206" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">器官</text>
          <text x="206" y="209" text-anchor="middle" font-size="10" fill="#2A5A3E">根莖葉花</text>
          <text x="245" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="254" y="166" width="70" height="54" rx="8" fill="#F4F4F1" stroke="#B5B8B4" stroke-dasharray="5 3"/>
          <text x="289" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9E3B3B">✕ 缺乏</text>
          <text x="289" y="209" text-anchor="middle" font-size="10" fill="#777B78">無器官系統</text>
          <text x="333" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="342" y="166" width="58" height="54" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="371" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">個體</text>
          <text x="371" y="209" text-anchor="middle" font-size="10" fill="#2A5A3E">一棵植物</text>

          <rect x="10" y="250" width="194" height="38" rx="8" fill="#E9F3EA" stroke="#005235" stroke-opacity="0.35"/>
          <text x="107" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">🌿 營養器官：根、莖、葉</text>
          <rect x="216" y="250" width="194" height="38" rx="8" fill="#FFEDE3" stroke="#D97707" stroke-opacity="0.45"/>
          <text x="313" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">🌸 生殖器官：花、果實、種子</text>
        </svg>`
      },
      {
        id: 'u1-s5',
        num: '重點 05',
        navLabel: '05 科學方法與顯微鏡',
        tag: '實驗操作',
        title: '做實驗與用顯微鏡：如何把微觀世界放大看清楚？',
        oneLiner: '複式顯微鏡看薄片、影像會整個轉 180°（偏哪就往哪推）；解剖顯微鏡看立體物體、方向跟真的一樣！',
        points: [
          {
            lead: '科學實驗的黃金鐵則',
            text: '完整流程是「觀察 → 提問題 → 查資料 → 提假設 → 設計實驗 → 結論」。設計實驗時要有 <span class="kw">實驗組</span> 和 <span class="kw">對照組</span>，兩組之間 <span class="kw-amber">只能改變 1 個條件（操作變因）</span>，其他全部要一模一樣！'
          },
          {
            lead: '複式顯微鏡：看薄且透光的玻片',
            text: '影像是平面的，而且會 <span class="kw-amber">上下顛倒、左右相反</span>（等同旋轉 180°，所以字母「b」看起來會變「q」）。如果標本歪到視野右下方，秘訣就是：<span class="kw">偏哪裡，玻片就往哪裡推</span>，它就會乖乖跑回正中央！'
          },
          {
            lead: '倍率怎麼算？低倍換高倍會變怎樣？',
            text: '<span class="kw">總放大倍率 ＝ 目鏡倍率 × 物鏡倍率</span>。從低倍換成高倍鏡時：細胞變大、看到的數量變少、視野變暗也變窄。記得把光圈調大或改用凹面鏡補光，而且 <span class="kw-amber">只能轉細調節輪</span>（轉粗調節輪容易壓破玻片！）。'
          },
          {
            lead: '解剖顯微鏡：看立體不透光的實物',
            text: '適合觀察昆蟲、花蕊、葉片表面，成像為 <span class="kw">立體且與實物方向完全相同</span>，操作前要先用眼距調整器與眼焦調整器配合雙眼。'
          }
        ],
        tip: '實驗細節必背：蓋玻片放下去時要呈「45° 角慢慢放下」，才能避免產生氣泡！滴加亞甲藍液或碘液則是為了把「細胞核」染色，方便在顯微鏡下看清楚。',
        diagramCaption: '圖解：熟記複式顯微鏡「b 變 q」180° 翻轉、移片口訣「偏哪推哪」，以及低倍與高倍視野的差別。',
        svg: `<svg viewBox="0 0 420 315" class="w-full h-auto" role="img" aria-label="複式顯微鏡成像翻轉、移片方向與高低倍鏡對比圖">
          <rect x="8" y="10" width="196" height="142" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="106" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">複式顯微鏡：旋轉 180°</text>
          <rect x="26" y="54" width="52" height="62" rx="6" fill="#F2F7F4" stroke="#005235" stroke-width="1.5"/>
          <text x="52" y="96" text-anchor="middle" font-size="34" font-weight="700" fill="#005235">b</text>
          <text x="52" y="134" text-anchor="middle" font-size="10.5" fill="#4A5550">實際玻片</text>
          <text x="102" y="88" text-anchor="middle" font-size="16" font-weight="700" fill="#D97707">↻</text>
          <text x="102" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#904D00">180°</text>
          <circle cx="156" cy="85" r="32" fill="#E9F3EA" stroke="#005235" stroke-width="2"/>
          <text x="156" y="96" text-anchor="middle" font-size="34" font-weight="700" fill="#904D00">q</text>
          <text x="156" y="134" text-anchor="middle" font-size="10.5" fill="#4A5550">上下左右相反</text>

          <rect x="216" y="10" width="196" height="142" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="314" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">移片口訣：偏哪推哪！</text>
          <circle cx="290" cy="86" r="38" fill="#FAF9F5" stroke="#005235" stroke-width="2"/>
          <line x1="252" y1="86" x2="328" y2="86" stroke="#CBD4CE" stroke-dasharray="3 3"/>
          <line x1="290" y1="48" x2="290" y2="124" stroke="#CBD4CE" stroke-dasharray="3 3"/>
          <circle cx="310" cy="104" r="8" fill="#2E8B57"/>
          <line x1="316" y1="110" x2="344" y2="132" stroke="#D97707" stroke-width="3"/>
          <polygon points="347,135 337,134 344,125" fill="#D97707"/>
          <rect x="334" y="64" width="70" height="44" rx="6" fill="#FFEDE3"/>
          <text x="369" y="83" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4D2600">偏右下方</text>
          <text x="369" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">就往右下推</text>

          <rect x="8" y="164" width="404" height="140" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="210" y="186" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">低倍鏡 vs. 高倍鏡 視野變化</text>
          <circle cx="88" cy="242" r="36" fill="#FFFFFF" stroke="#005235" stroke-width="2"/>
          <circle cx="72" cy="230" r="6" fill="#77B58C"/>
          <circle cx="92" cy="226" r="6" fill="#77B58C"/>
          <circle cx="106" cy="238" r="6" fill="#77B58C"/>
          <circle cx="76" cy="250" r="6" fill="#77B58C"/>
          <circle cx="96" cy="256" r="6" fill="#77B58C"/>
          <text x="88" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">低倍：亮・多・小</text>
          <text x="206" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">換高倍鏡</text>
          <line x1="146" y1="246" x2="262" y2="246" stroke="#904D00" stroke-width="2.5"/>
          <polygon points="266,246 256,240 256,252" fill="#904D00"/>
          <text x="206" y="268" text-anchor="middle" font-size="10.5" font-weight="700" fill="#A62B2B">只能轉細調節輪！</text>
          <circle cx="328" cy="242" r="36" fill="#DCE5DF" stroke="#005235" stroke-width="2"/>
          <circle cx="328" cy="242" r="18" fill="#5D9E73" stroke="#005235" stroke-width="1.5"/>
          <circle cx="328" cy="242" r="5" fill="#003823"/>
          <text x="328" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">高倍：暗・少・大</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜動物細胞 vs. 植物細胞構造比較',
        headers: ['構造名稱', '動物細胞（如口腔皮膜）', '植物細胞（如葉片細胞）', '白話記法（主要功能）'],
        rows: [
          ['細胞壁', '✕ 無', '✓ 有（纖維素組成）', '像厚城牆，保護並撐出固定形狀'],
          ['細胞膜', '✓ 有', '✓ 有', '像大樓警衛，決定哪些物質能進出'],
          ['細胞核', '✓ 有（多在中央）', '✓ 有（常偏旁側）', '大老闆辦公室，藏著遺傳物質 DNA'],
          ['粒線體', '✓ 有', '✓ 有', '細胞發電廠，行呼吸作用產生能量'],
          ['葉綠體', '✕ 無', '✓ 綠色細胞才有', '太陽能工廠，行光合作用製造養分'],
          ['液胞', '小而多', '大而少（常佔中央）', '大倉庫，暫存水分、養分與廢物']
        ]
      },
      {
        title: '速查表 2｜複式顯微鏡 vs. 解剖顯微鏡比較',
        headers: ['比較項目', '複式顯微鏡', '解剖顯微鏡'],
        rows: [
          ['適合觀察對象', '薄且可透光的玻片標本（如細胞、草履蟲）', '較大、不透光的立體實物（如昆蟲、花蕊）'],
          ['看到的影像', '平面、上下顛倒、左右相反（b 變 q）', '立體、與實物方向完全相同'],
          ['放大倍率', '較高（目鏡倍率 × 物鏡倍率）', '較低（多為數十倍）'],
          ['調焦與操作重點', '先用低倍＋粗調節輪；換高倍後只能用細調節輪', '先調眼距與眼焦調整器，再轉調節輪對焦']
        ]
      }
    ]
  },

  {
    id: 'u2',
    volume: 'vol1',
    code: '單元 02',
    grade: '第一冊 · 七年級上學期',
    title: '養分與能量',
    description: '吃進去的食物怎麼變成力氣？這單元一次搞懂六大養分、超挑食的酵素、植物的光合作用，還有食物在我們肚子裡走過的每一站！',
    conceptCount: '4 大圖文重點',
    richSections: [
      {
        id: 'u2-s1',
        num: '重點 01',
        navLabel: '01 養分種類與檢測',
        tag: '食物與熱量',
        title: '哪些食物有熱量？怎麼用試劑抓出澱粉跟糖？',
        oneLiner: '六大養分只有「醣類、蛋白質、脂質」有熱量；測澱粉找碘液變藍黑，測葡萄糖找本氏液隔水加熱看變色！',
        points: [
          {
            lead: '能提供能量的 3 大養分（記得熱量數字！）',
            text: '<span class="kw">醣類</span>（4 大卡/克，像米飯麵包）、<span class="kw">蛋白質</span>（4 大卡/克，像蛋豆魚肉）、<span class="kw-amber">脂質</span>（9 大卡/克，熱量最高！像沙拉油、堅果）。細胞靠粒線體分解它們來產生能量。'
          },
          {
            lead: '沒熱量但缺一不可的 3 大幫手',
            text: '<span class="kw">水、維生素、礦物質</span> 雖然不提供熱量，但沒它們身體無法正常代謝（例如缺鈣容易骨質疏鬆、缺鐵容易貧血）。'
          },
          {
            lead: '抓澱粉用「碘液」',
            text: '原本是黃褐色的 <span class="kw">碘液</span>，只要一碰到澱粉，不用加熱就會立刻變成 <span class="kw-amber">藍黑色</span>！'
          },
          {
            lead: '抓葡萄糖用「本氏液」＋ 隔水加熱',
            text: '原本淡藍色的 <span class="kw">本氏液</span> 一定要 <span class="kw-amber">隔水加熱</span> 才會反應！含糖量從少到多，顏色會依序變成：<span class="kw">綠 → 黃 → 橙 → 紅</span>（越紅代表糖越多！）。'
          }
        ],
        tip: '超常見陷阱：食物中的「纖維素」雖然也屬於醣類，但人體沒有分解纖維素的酵素，所以吃蔬菜補充的纖維素無法提供熱量，主要是幫忙腸胃蠕動！',
        diagramCaption: '圖解：上半部比較三大養分每公克熱量；下半部呈現碘液與本氏液加熱後的顏色變化。',
        svg: `<svg viewBox="0 0 420 315" class="w-full h-auto" role="img" aria-label="六大養分熱量與碘液本氏液變色圖解">
          <text x="14" y="24" font-size="12.5" font-weight="700" fill="#005235">① 每公克養分產生的熱量</text>
          <rect x="14" y="34" width="392" height="106" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <!-- Bar 1: Carbs -->
          <rect x="44" y="78" width="54" height="36" rx="5" fill="#5D9E73"/>
          <text x="71" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">4 大卡</text>
          <text x="71" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2A3B32">醣類</text>
          <!-- Bar 2: Protein -->
          <rect x="128" y="78" width="54" height="36" rx="5" fill="#4B96BD"/>
          <text x="155" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1C4E69">4 大卡</text>
          <text x="155" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2A3B32">蛋白質</text>
          <!-- Bar 3: Fat -->
          <rect x="212" y="46" width="54" height="68" rx="5" fill="#D97707"/>
          <text x="239" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">9 大卡 ★</text>
          <text x="239" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2A3B32">脂質</text>
          <!-- No Energy Box -->
          <rect x="288" y="48" width="106" height="78" rx="8" fill="#F2F7F4" stroke="#C8DFD0"/>
          <text x="341" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">不提供熱量</text>
          <text x="341" y="90" text-anchor="middle" font-size="11.5" fill="#4A5550">水・維生素</text>
          <text x="341" y="110" text-anchor="middle" font-size="11.5" fill="#4A5550">礦物質</text>

          <text x="14" y="166" font-size="12.5" font-weight="700" fill="#005235">② 養分檢測變色速查</text>
          <!-- Iodine Box -->
          <rect x="14" y="176" width="166" height="126" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="97" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">測「澱粉」：碘液</text>
          <circle cx="56" cy="240" r="20" fill="#C48A3B" stroke="#8C5D1B" stroke-width="1.5"/>
          <text x="56" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">黃褐</text>
          <text x="97" y="245" text-anchor="middle" font-size="16" font-weight="700" fill="#4A5550">→</text>
          <circle cx="138" cy="240" r="20" fill="#232B45" stroke="#101524" stroke-width="1.5"/>
          <text x="138" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">藍黑</text>
          <text x="97" y="286" text-anchor="middle" font-size="11" fill="#4A5550">免加熱・遇澱粉立刻變色</text>

          <!-- Benedict Box -->
          <rect x="192" y="176" width="214" height="126" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="299" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">測「葡萄糖」：本氏液＋加熱</text>
          <circle cx="218" cy="240" r="15" fill="#6BB6E3"/>
          <text x="218" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">無</text>
          <circle cx="258" cy="240" r="15" fill="#4EA866"/>
          <text x="258" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">綠</text>
          <circle cx="298" cy="240" r="15" fill="#E8C547"/>
          <text x="298" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="#4D3900">黃</text>
          <circle cx="338" cy="240" r="15" fill="#E68A2E"/>
          <text x="338" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">橙</text>
          <circle cx="378" cy="240" r="15" fill="#C94A4A"/>
          <text x="378" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">紅</text>
          <line x1="252" y1="268" x2="376" y2="268" stroke="#904D00" stroke-width="2"/>
          <polygon points="382,268 373,263 373,273" fill="#904D00"/>
          <text x="256" y="287" font-size="10.5" fill="#4A5550">糖少</text>
          <text x="380" y="287" text-anchor="end" font-size="10.5" font-weight="700" fill="#A62B2B">糖越多越紅</text>
        </svg>`
      },
      {
        id: 'u2-s2',
        num: '重點 02',
        navLabel: '02 酵素的特性與活性',
        tag: '代謝小幫手',
        title: '超挑食又怕燙的「酵素（酶）」怎麼運作？',
        oneLiner: '酵素是蛋白質做的催化劑：只幫固定對象工作、用完還能重複用，但太燙會「熟掉」永遠報銷！',
        points: [
          {
            lead: '酵素的 3 大招牌特性',
            text: '① <span class="kw">專一性</span>：像一把鑰匙只開一把鎖，澱粉酶只拆澱粉、絕不碰蛋白質。<br>② <span class="kw">可重複使用</span>：反應前後構造完全不變，做完這單接下一單。<br>③ <span class="kw">體外也能作用</span>：把唾液吐到試管裡一樣能分解澱粉！'
          },
          {
            lead: '溫度對酵素的影響（冷了會睡著，燙了直接壞掉）',
            text: '在適宜溫度內，溫度越高反應越快；<span class="kw">低溫</span> 只是讓酵素暫時偷懶（回溫就恢復），但 <span class="kw-amber">高溫煮沸</span> 會破壞蛋白質結構，冷卻後也 <span class="kw-amber">永久失去活性</span>！'
          },
          {
            lead: '酸鹼性（pH）各有喜好',
            text: '每種酵素喜歡的工作環境不同：胃蛋白酶愛 <span class="kw-amber">酸性（胃酸）</span>、唾液澱粉酶愛 <span class="kw">中性</span>、小腸裡的胰蛋白酶愛 <span class="kw">弱鹼性</span>。'
          }
        ],
        tip: '實驗題最愛考：「把唾液先煮沸 10 分鐘再降回 37°C，能不能分解澱粉？」答案是「完全不行」！因為高溫已經把酵素結構永久破壞了（就像蛋白煮熟變不回生蛋一樣）。',
        diagramCaption: '圖解：上方展示酵素的專一性與重複利用；下方比較溫度（高溫失活）與酸鹼值（各酵素最適 pH 不同）曲線。',
        svg: `<svg viewBox="0 0 420 320" class="w-full h-auto" role="img" aria-label="酵素專一性及溫度與酸鹼性影響曲線圖">
          <!-- Top: Lock and Key -->
          <rect x="10" y="10" width="400" height="114" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="24" y="32" font-size="12" font-weight="700" fill="#005235">① 專一性 ＆ 可重複使用（反應前後構造不變）</text>
          <!-- Enzyme -->
          <path d="M36 96 L36 66 L54 66 L62 78 L70 66 L88 66 L88 96 Z" fill="#2E8B57"/>
          <text x="62" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#005235">酵素 A</text>
          <!-- Substrate -->
          <polygon points="50,44 74,44 62,62" fill="#D97707"/>
          <text x="114" y="82" font-size="15" font-weight="700" fill="#4A5550">→</text>
          <!-- Complex -->
          <path d="M144 96 L144 66 L162 66 L170 78 L178 66 L196 66 L196 96 Z" fill="#2E8B57"/>
          <polygon points="158,58 182,58 170,76" fill="#D97707"/>
          <text x="170" y="112" text-anchor="middle" font-size="10.5" fill="#4A5550">精準結合</text>
          <text x="220" y="82" font-size="15" font-weight="700" fill="#4A5550">→</text>
          <!-- Split Products + Intact Enzyme -->
          <path d="M250 96 L250 66 L268 66 L276 78 L284 66 L302 66 L302 96 Z" fill="#2E8B57"/>
          <circle cx="262" cy="50" r="8" fill="#E68A2E"/>
          <circle cx="290" cy="50" r="8" fill="#E68A2E"/>
          <text x="276" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#005235">酵素完好可再用</text>
          <rect x="322" y="48" width="76" height="50" rx="8" fill="#FFEDE3"/>
          <text x="360" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">主成分</text>
          <text x="360" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">蛋白質</text>

          <!-- Bottom Left: Temp Curve -->
          <rect x="10" y="136" width="196" height="174" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="108" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">② 溫度影響活性</text>
          <line x1="36" y1="264" x2="188" y2="264" stroke="#555" stroke-width="1.5"/>
          <line x1="36" y1="264" x2="36" y2="174" stroke="#555" stroke-width="1.5"/>
          <path d="M40 258 Q96 248 122 186 Q138 184 152 262" fill="none" stroke="#D97707" stroke-width="2.8"/>
          <text x="64" y="280" text-anchor="middle" font-size="10" fill="#4A5550">低溫(慢)</text>
          <text x="122" y="280" text-anchor="middle" font-size="10" font-weight="700" fill="#005235">37°C</text>
          <text x="166" y="280" text-anchor="middle" font-size="10" font-weight="700" fill="#A62B2B">高溫失活</text>
          <text x="108" y="298" text-anchor="middle" font-size="10.5" fill="#7D3C3C">煮沸後結構破壞無法復原</text>

          <!-- Bottom Right: pH Curves -->
          <rect x="214" y="136" width="196" height="174" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="312" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">③ 酸鹼性 (pH) 偏好</text>
          <line x1="234" y1="264" x2="394" y2="264" stroke="#555" stroke-width="1.5"/>
          <line x1="234" y1="264" x2="234" y2="174" stroke="#555" stroke-width="1.5"/>
          <!-- Pepsin (Acid) -->
          <path d="M242 262 Q260 186 278 262" fill="none" stroke="#C94A4A" stroke-width="2.4"/>
          <text x="260" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#A62B2B">胃(酸)</text>
          <!-- Amylase (Neutral) -->
          <path d="M286 262 Q312 186 338 262" fill="none" stroke="#2E8B57" stroke-width="2.4"/>
          <text x="312" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#005235">唾液(中)</text>
          <!-- Trypsin (Alkaline) -->
          <path d="M342 262 Q364 186 386 262" fill="none" stroke="#3D85A8" stroke-width="2.4"/>
          <text x="364" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1B5B7A">胰(鹼)</text>
          <text x="256" y="280" text-anchor="middle" font-size="10" fill="#4A5550">pH 2</text>
          <text x="312" y="280" text-anchor="middle" font-size="10" fill="#4A5550">pH 7</text>
          <text x="366" y="280" text-anchor="middle" font-size="10" fill="#4A5550">pH 9</text>
          <text x="312" y="298" text-anchor="middle" font-size="10.5" fill="#4A5550">不同消化液各有最適 pH</text>
        </svg>`
      },
      {
        id: 'u2-s3',
        num: '重點 03',
        navLabel: '03 植物光合作用',
        tag: '植物生理',
        title: '植物怎麼曬太陽就吃飽？光合作用兩大步驟',
        oneLiner: '葉綠體先靠陽光把水拆開放出氧氣（光反應），再用能量把二氧化碳組裝成葡萄糖（碳反應）！',
        points: [
          {
            lead: '原料從哪來？產物是什麼？',
            text: '原料是根吸上來的 <span class="kw">水</span> 和從氣孔進來的 <span class="kw">二氧化碳</span>；在葉綠體吸收太陽能後，製造出 <span class="kw-amber">葡萄糖</span>（養分）、<span class="kw">氧氣</span> 與少許水。'
          },
          {
            lead: '步驟 1：光反應（需要光！）',
            text: '葉綠素吸收太陽能，把 <span class="kw">水</span> 分解，放出我們呼吸要用的 <span class="kw-amber">氧氣</span>，並順便存下化學能量。'
          },
          {
            lead: '步驟 2：碳反應（靠酵素幫忙，不直接需光）',
            text: '利用光反應存好的能量，由酵素幫忙把 <span class="kw">二氧化碳</span> 合成 <span class="kw-amber">葡萄糖</span>（之後植物常把它轉成澱粉儲存起來）。'
          },
          {
            lead: '測葉片有沒有澱粉，為什麼要泡熱酒精？',
            text: '先把葉片放進滾水煮軟，再放進 <span class="kw-amber">酒精隔水加熱</span>（酒精易燃不能直接燒！），目的是 <span class="kw">溶解葉綠素讓葉片褪色</span>，這樣滴碘液才看得出有沒有變藍黑色！'
          }
        ],
        tip: '超常考觀念：① 光合作用放出的「氧氣」是來自「水」，不是來自二氧化碳！② 葉片遮住鋁箔紙的部分因為照不到光、沒辦法行光合作用，滴碘液後會維持黃褐色（不變藍黑）。',
        diagramCaption: '圖解：葉綠體內的光反應與碳反應分工合作，把水與二氧化碳轉變成氧氣與葡萄糖。',
        svg: `<svg viewBox="0 0 420 300" class="w-full h-auto" role="img" aria-label="植物光合作用光反應與碳反應流程圖">
          <!-- Outer Chloroplast -->
          <rect x="14" y="14" width="392" height="222" rx="28" fill="#E9F3EA" stroke="#005235" stroke-width="2.5"/>
          <text x="210" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">🌿 葉綠體內的光合作用工廠</text>

          <!-- Sun -->
          <circle cx="58" cy="70" r="18" fill="#F5B041"/>
          <text x="58" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">太陽</text>
          <line x1="78" y1="80" x2="104" y2="96" stroke="#D97707" stroke-width="2.5"/>
          <polygon points="108,99 98,99 104,90" fill="#D97707"/>

          <!-- Input Water -->
          <rect x="92" y="48" width="68" height="28" rx="14" fill="#B6DDF0" stroke="#3D85A8"/>
          <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1B5B7A">水 (H₂O)</text>
          <line x1="126" y1="76" x2="126" y2="96" stroke="#3D85A8" stroke-width="2"/>
          <polygon points="121,93 131,93 126,101" fill="#3D85A8"/>

          <!-- Light Reaction Box -->
          <rect x="66" y="102" width="120" height="58" rx="12" fill="#2E8B57"/>
          <text x="126" y="127" text-anchor="middle" font-size="13.5" font-weight="700" fill="#FFFFFF">光反應</text>
          <text x="126" y="146" text-anchor="middle" font-size="10.5" fill="#E9F3EA">葉綠素吸光分解水</text>

          <!-- Output O2 -->
          <line x1="126" y1="160" x2="126" y2="184" stroke="#005235" stroke-width="2.2"/>
          <polygon points="121,181 131,181 126,190" fill="#005235"/>
          <rect x="86" y="191" width="80" height="28" rx="14" fill="#FFFFFF" stroke="#005235" stroke-width="1.5"/>
          <text x="126" y="209" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">氧氣 (O₂)</text>

          <!-- Energy Transfer Arrow -->
          <line x1="186" y1="131" x2="232" y2="131" stroke="#D97707" stroke-width="3"/>
          <polygon points="238,131 228,125 228,137" fill="#D97707"/>
          <rect x="190" y="106" width="44" height="20" rx="6" fill="#FFEDE3"/>
          <text x="212" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">能量</text>

          <!-- Input CO2 -->
          <rect x="252" y="48" width="106" height="28" rx="14" fill="#EAECEB" stroke="#6B726E"/>
          <text x="305" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#333B37">二氧化碳 (CO₂)</text>
          <line x1="305" y1="76" x2="305" y2="96" stroke="#6B726E" stroke-width="2"/>
          <polygon points="300,93 310,93 305,101" fill="#6B726E"/>

          <!-- Carbon Reaction Box -->
          <rect x="242" y="102" width="126" height="58" rx="12" fill="#904D00"/>
          <text x="305" y="127" text-anchor="middle" font-size="13.5" font-weight="700" fill="#FFFFFF">碳反應</text>
          <text x="305" y="146" text-anchor="middle" font-size="10.5" fill="#FFEDE3">酵素催化合成養分</text>

          <!-- Output Glucose + Water -->
          <line x1="305" y1="160" x2="305" y2="184" stroke="#904D00" stroke-width="2.2"/>
          <polygon points="300,181 310,181 305,190" fill="#904D00"/>
          <rect x="242" y="191" width="128" height="28" rx="14" fill="#FFEDE3" stroke="#D97707" stroke-width="1.5"/>
          <text x="306" y="209" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">葡萄糖 ＋ 水</text>

          <!-- Bottom Total Equation -->
          <rect x="14" y="250" width="392" height="38" rx="8" fill="#FFFDF9" stroke="#C8DFD0" stroke-width="1.5"/>
          <text x="210" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">總反應：水 ＋ 二氧化碳 —(光・葉綠體)→ 葡萄糖 ＋ 氧氣 ＋ 水</text>
        </svg>`
      },
      {
        id: 'u2-s4',
        num: '重點 04',
        navLabel: '04 人體消化系統',
        tag: '人體系統',
        title: '便當吃下去後怎麼變養分？消化道 7 大關卡！',
        oneLiner: '食物走「消化管」、消化腺倒「酵素」幫忙切碎；其中小腸是最全能的主戰場，所有養分最後都在小腸吸收！',
        points: [
          {
            lead: '動物的 3 種消化構造',
            text: '變形蟲靠 <span class="kw">食泡</span>（無口無肛門）；水螅、水母靠 <span class="kw">囊狀消化腔</span>（有口無肛門，吃跟排同一個洞）；蚯蚓、魚、鳥跟人類則是 <span class="kw-amber">管狀消化道</span>（有口有肛門，效率最高）。'
          },
          {
            lead: '食物經過的「消化管」順序',
            text: '<span class="kw">口腔 → 咽 → 食道 → 胃 → 小腸 → 大腸 → 肛門</span>。特別注意：肝臟跟胰臟只是在旁邊送消化液進小腸，食物「不會」經過它們喔！'
          },
          {
            lead: '各站消化分工（澱粉口、蛋白胃、脂質小腸）',
            text: '① <span class="kw">口腔</span>：唾液先拆澱粉。<br>② <span class="kw">胃</span>：胃酸殺菌＋胃液先拆蛋白質。<br>③ <span class="kw-amber">小腸</span>：集合膽汁、胰液、腸液，把澱粉、蛋白質、脂質全部拆到最小，再用 <span class="kw">小腸絨毛</span> 吸收！'
          },
          {
            lead: '肝臟分泌的「膽汁」超特別',
            text: '膽汁由 <span class="kw">肝臟</span> 製造、暫存在 <span class="kw">膽囊</span>，它 <span class="kw-amber">完全不含任何消化酵素</span>，功能像洗碗精，把大油滴「乳化」成小油滴，方便胰液徹底分解！'
          }
        ],
        tip: '三大必考陷阱：① 膽汁是「肝臟」製造的，不是膽囊！② 「肛門」排便叫做排遺，不算排泄器官（排泄是排細胞代謝廢物如尿液）。③ 食物不會經過肝臟、膽囊和胰臟！',
        diagramCaption: '圖解：食物沿消化管一路被切小分子，最後由小腸絨毛分別吸收進入微血管與乳糜管。',
        svg: `<svg viewBox="0 0 420 315" class="w-full h-auto" role="img" aria-label="人體消化管順序與消化腺分工流程圖">
          <text x="14" y="22" font-size="12.5" font-weight="700" fill="#005235">食物走過的路線（消化管）＆ 消化液支援</text>
          <!-- Row 1: Mouth -> Pharynx -> Esophagus -> Stomach -->
          <rect x="14" y="38" width="76" height="56" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="52" y="61" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">1. 口腔</text>
          <text x="52" y="81" text-anchor="middle" font-size="10" fill="#2A5A3E">唾液拆澱粉</text>
          <text x="102" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#005235">→</text>

          <rect x="114" y="38" width="84" height="56" rx="8" fill="#F4F5F2" stroke="#B5B8B4"/>
          <text x="156" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#333">2. 咽・食道</text>
          <text x="156" y="81" text-anchor="middle" font-size="10" fill="#666">純運送無消化</text>
          <text x="210" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#005235">→</text>

          <rect x="222" y="38" width="86" height="56" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="265" y="61" text-anchor="middle" font-size="12.5" font-weight="700" fill="#4D2600">3. 胃</text>
          <text x="265" y="81" text-anchor="middle" font-size="10" fill="#904D00">胃液拆蛋白質</text>
          <text x="320" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#005235">→</text>

          <!-- Down connector to Small Intestine -->
          <rect x="332" y="38" width="74" height="56" rx="8" fill="#005235"/>
          <text x="369" y="61" text-anchor="middle" font-size="12.5" font-weight="700" fill="#FFFFFF">4. 小腸 ★</text>
          <text x="369" y="81" text-anchor="middle" font-size="10" fill="#E9F3EA">消化吸收主力</text>

          <!-- Accessory Glands feeding Small Intestine -->
          <rect x="14" y="114" width="186" height="72" rx="10" fill="#FFF9F2" stroke="#D97707" stroke-dasharray="5 3"/>
          <text x="107" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">場外支援（食物不經過！）</text>
          <text x="26" y="156" font-size="11" fill="#4D2600">• 肝臟 → 膽汁（無酵素，乳化脂質）</text>
          <text x="26" y="175" font-size="11" fill="#4D2600">• 胰臟 → 胰液（醣、蛋白、脂全拆）</text>
          <line x1="200" y1="150" x2="232" y2="150" stroke="#D97707" stroke-width="2"/>
          <polygon points="238,150 228,145 228,155" fill="#D97707"/>

          <!-- Small Intestine Detail -->
          <rect x="240" y="114" width="166" height="72" rx="10" fill="#E9F3EA" stroke="#005235" stroke-width="1.8"/>
          <text x="323" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">小腸絨毛吸收養分</text>
          <text x="252" y="156" font-size="10.8" fill="#003823">• 微血管：葡萄糖、胺基酸</text>
          <text x="252" y="175" font-size="10.8" fill="#003823">• 乳糜管：脂肪酸、甘油</text>

          <!-- Row 3: Large Intestine -> Anus -->
          <line x1="323" y1="186" x2="323" y2="212" stroke="#005235" stroke-width="2"/>
          <polygon points="318,209 328,209 323,217" fill="#005235"/>

          <rect x="220" y="219" width="186" height="50" rx="8" fill="#F4F5F2" stroke="#B5B8B4"/>
          <text x="313" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#333">5. 大腸（吸收剩餘水分）</text>
          <text x="313" y="258" text-anchor="middle" font-size="10" fill="#666">未消化殘渣形成糞便</text>

          <text x="206" y="248" text-anchor="middle" font-size="14" font-weight="700" fill="#555">←</text>

          <rect x="14" y="219" width="178" height="50" rx="8" fill="#FFF5F5" stroke="#E0B4B4"/>
          <text x="103" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#A62B2B">6. 肛門（排遺）</text>
          <text x="103" y="258" text-anchor="middle" font-size="10" fill="#7D3C3C">注意：肛門不是排泄器官！</text>

          <text x="210" y="298" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">口訣記憶：口腔澱粉 → 胃蛋白 → 小腸全部拆光光＋吸收！</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜三大產能養分消化場所與吸收途徑比較',
        headers: ['養分種類', '最早開始分解處', '幫忙分解的消化液', '變成的小分子 ＆ 吸收處'],
        rows: [
          ['醣類（澱粉）', '口腔', '唾液、胰液、腸液', '葡萄糖（小腸絨毛微血管）'],
          ['蛋白質', '胃', '胃液、胰液、腸液', '胺基酸（小腸絨毛微血管）'],
          ['脂質', '小腸', '膽汁（乳化）＋ 胰液（脂酶）', '脂肪酸與甘油（小腸絨毛乳糜管）']
        ]
      },
      {
        title: '速查表 2｜澱粉與葡萄糖檢測實驗速查',
        headers: ['想測的養分', '使用試劑', '需要加熱嗎？', '有反應時的顏色變化'],
        rows: [
          ['澱粉', '碘液（原色：黃褐色）', '✕ 不需要', '立刻變成藍黑色'],
          ['葡萄糖', '本氏液（原色：淡藍色）', '✓ 一定要隔水加熱', '由糖少到糖多：綠 → 黃 → 橙 → 紅']
        ]
      }
    ]
  },

  {
    id: 'u3',
    volume: 'vol1',
    code: '單元 03',
    grade: '第一冊 · 七年級上學期',
    title: '運輸作用',
    description: '高聳的大樹怎麼把水送到 10 層樓高的樹梢？我們的心臟又怎麼把氧氣送到全身每個角落？用圖解一次看懂植物維管束與人體血液雙循環！',
    conceptCount: '4 大圖文重點',
    richSections: [
      {
        id: 'u3-s1',
        num: '重點 01',
        navLabel: '01 植物維管束與年輪',
        tag: '植物構造',
        title: '植物體內的高速公路：維管束排列與年輪的秘密',
        oneLiner: '植物靠「內木（水）、外韌（養分）」運送物資；木本植物每年長出深淺交替的木質部，就變成我們看到的年輪！',
        points: [
          {
            lead: '小生物不用血管，大植物靠維管束',
            text: '單細胞生物（草履蟲）、水螅和蘚苔植物身體太小，只靠 <span class="kw">擴散作用與細胞質流動</span> 就夠用；大型植物則需要專門的運輸管線——<span class="kw">維管束</span>。'
          },
          {
            lead: '記住位置口訣：「內木外韌」',
            text: '維管束內側是 <span class="kw">木質部</span>（專門送水分與礦物質），外側是 <span class="kw-amber">韌皮部</span>（專門送光合作用做好的養分）。'
          },
          {
            lead: '單子葉 vs. 雙子葉莖的排列方式',
            text: '<span class="kw">單子葉植物</span>（如玉米、水稻，平行脈）的維管束像灑芝麻一樣 <span class="kw">散生排列</span>；<span class="kw">雙子葉植物</span>（如向日葵、榕樹，網狀脈）則整齊排成一圈 <span class="kw-amber">環狀排列</span>。'
          },
          {
            lead: '形成層、樹皮、木材與年輪',
            text: '多年生木本雙子葉植物中間夾著會分裂的 <span class="kw">形成層</span>：形成層以外統稱 <span class="kw-amber">樹皮（含韌皮部）</span>，以內叫 <span class="kw">木材（木質部）</span>。春夏溫暖雨多，新木質部細胞大、顏色淺；秋冬冷又乾，細胞小、顏色深，一淺一深就是 <span class="kw">年輪</span>！'
          }
        ],
        tip: '超愛考：樹幹被松鼠或人「環狀剝皮」後為什麼會枯死？因為樹皮包含「韌皮部」，剝掉後葉子做的養分送不到根部，根會先餓死，接著無法吸水，整棵樹就死了！',
        diagramCaption: '圖解：左邊比較單／雙子葉莖的維管束排列；右邊拆解木本植物樹幹的樹皮、形成層、木材與年輪。',
        svg: `<svg viewBox="0 0 420 305" class="w-full h-auto" role="img" aria-label="單雙子葉維管束排列與木本年輪構造圖">
          <!-- Monocot -->
          <rect x="8" y="10" width="128" height="175" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="72" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">單子葉莖</text>
          <circle cx="72" cy="96" r="46" fill="#F2F9F3" stroke="#005235" stroke-width="2"/>
          <circle cx="54" cy="76" r="5" fill="#D97707"/><circle cx="88" cy="72" r="5" fill="#D97707"/>
          <circle cx="70" cy="94" r="5" fill="#D97707"/><circle cx="48" cy="108" r="5" fill="#D97707"/>
          <circle cx="94" cy="106" r="5" fill="#D97707"/><circle cx="72" cy="122" r="5" fill="#D97707"/>
          <circle cx="60" cy="64" r="4" fill="#D97707"/><circle cx="84" cy="90" r="4" fill="#D97707"/>
          <text x="72" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">散生排列</text>
          <text x="72" y="176" text-anchor="middle" font-size="10" fill="#4A5550">例：玉米、水稻</text>

          <!-- Dicot -->
          <rect x="146" y="10" width="128" height="175" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="210" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">雙子葉莖</text>
          <circle cx="210" cy="96" r="46" fill="#F2F9F3" stroke="#005235" stroke-width="2"/>
          <circle cx="210" cy="96" r="30" fill="none" stroke="#1B6B4A" stroke-width="1.5" stroke-dasharray="3 2"/>
          <!-- Ring bundles -->
          <circle cx="210" cy="62" r="5.5" fill="#D97707"/><circle cx="234" cy="72" r="5.5" fill="#D97707"/>
          <circle cx="244" cy="96" r="5.5" fill="#D97707"/><circle cx="234" cy="120" r="5.5" fill="#D97707"/>
          <circle cx="210" cy="130" r="5.5" fill="#D97707"/><circle cx="186" cy="120" r="5.5" fill="#D97707"/>
          <circle cx="176" cy="96" r="5.5" fill="#D97707"/><circle cx="186" cy="72" r="5.5" fill="#D97707"/>
          <text x="210" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">環狀排列</text>
          <text x="210" y="176" text-anchor="middle" font-size="10" fill="#4A5550">例：榕樹、向日葵</text>

          <!-- Tree Rings -->
          <rect x="284" y="10" width="128" height="175" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="348" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">木本年輪</text>
          <circle cx="348" cy="96" r="46" fill="#7D5232"/>
          <circle cx="348" cy="96" r="40" fill="#F2DEC1" stroke="#005235" stroke-width="1.8"/>
          <circle cx="348" cy="96" r="30" fill="#DFBE92" stroke="#9C6E3B" stroke-width="2"/>
          <circle cx="348" cy="96" r="20" fill="#F2DEC1" stroke="#9C6E3B" stroke-width="2"/>
          <circle cx="348" cy="96" r="10" fill="#DFBE92" stroke="#9C6E3B" stroke-width="1.5"/>
          <text x="348" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4D2600">全是木質部構成</text>
          <text x="348" y="176" text-anchor="middle" font-size="10" fill="#6B533C">春夏淺大・秋冬深小</text>

          <!-- Bottom Layer Guide -->
          <rect x="8" y="198" width="404" height="96" rx="10" fill="#E9F3EA" stroke="#005235" stroke-opacity="0.3"/>
          <text x="210" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">雙子葉木本莖「由外到內」順序（必背！）</text>
          <rect x="22" y="234" width="112" height="46" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="78" y="254" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4D2600">樹皮（外側）</text>
          <text x="78" y="271" text-anchor="middle" font-size="10" fill="#904D00">含韌皮部・運養分</text>
          <text x="145" y="261" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>
          <rect x="156" y="234" width="96" height="46" rx="8" fill="#005235"/>
          <text x="204" y="254" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">形成層</text>
          <text x="204" y="271" text-anchor="middle" font-size="10" fill="#E9F3EA">分裂長粗</text>
          <text x="263" y="261" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>
          <rect x="274" y="234" width="124" height="46" rx="8" fill="#FFFFFF" stroke="#005235"/>
          <text x="336" y="254" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">木材（內側）</text>
          <text x="336" y="271" text-anchor="middle" font-size="10" fill="#2A5A3E">木質部・運水分</text>
        </svg>`
      },
      {
        id: 'u3-s2',
        num: '重點 02',
        navLabel: '02 水分蒸散與養分運輸',
        tag: '植物生理',
        title: '沒有心臟的大樹，怎麼把水吸上去、養分送下去？',
        oneLiner: '水分像「用吸管吸飲料」，靠葉片蒸散作用單向往上拉；養分則像「雙向快遞」，上下都能送！',
        points: [
          {
            lead: '水分與礦物質：單向由下往上',
            text: '根部長出細細的 <span class="kw">根毛</span> 來增加吸水面積，水分進入 <span class="kw">木質部</span> 後一路往上送。最主要的拉力叫做 <span class="kw-amber">蒸散作用</span>（水分從葉片氣孔散失，就像吸管往上吸，把底下的水整串拉上來！）。'
          },
          {
            lead: '氣孔開關由「保衛細胞」控制',
            text: '<span class="kw">白天</span> 水分充沛、保衛細胞膨脹 → 氣孔 <span class="kw">張開</span>（加速蒸散與吸收 CO₂）；<span class="kw">晚上</span> 或缺水時保衛細胞萎縮 → 氣孔 <span class="kw-amber">關閉</span>（減少水分散失）。'
          },
          {
            lead: '養分運輸：可向上也可向下（雙向！）',
            text: '葉片光合作用做好的養分，經 <span class="kw-amber">韌皮部</span> 往下送到莖、根儲存（像甘藷、蘿蔔）；春天發芽時，根莖儲存的養分也可以經韌皮部 <span class="kw">往上送</span> 給新葉子用！'
          }
        ],
        tip: '常考實驗：把兩枝芹菜插進紅墨水裡，一枝留葉子、一枝把葉子全摘掉，哪一枝吸得快？答案是「留葉子的」！因為葉片行蒸散作用拉力最強，紅墨水也會把芹菜莖裡的「木質部」染成紅色！',
        diagramCaption: '圖解：左邊對比木質部單向吸水與韌皮部雙向送養分；右邊顯示白天與晚上氣孔開閉狀態。',
        svg: `<svg viewBox="0 0 420 305" class="w-full h-auto" role="img" aria-label="植物水分單向蒸散與養分雙向運輸及氣孔開閉圖">
          <!-- Left: Tree Transport -->
          <rect x="8" y="10" width="218" height="284" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="117" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">植物體內兩條運輸線</text>
          <!-- Tree Canopy -->
          <ellipse cx="117" cy="86" rx="64" ry="34" fill="#A5D4B3" stroke="#005235" stroke-width="1.5"/>
          <text x="117" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">葉片（蒸散＋製造養分）</text>
          <text x="117" y="102" text-anchor="middle" font-size="10" fill="#1B5B7A">↑ 水氣散失（拉力最大！）</text>
          <!-- Trunk -->
          <rect x="92" y="118" width="50" height="104" fill="#E8D2B5" stroke="#8C6239" stroke-width="1.5"/>
          <!-- Water Arrow (Up only) -->
          <line x1="72" y1="226" x2="72" y2="128" stroke="#2D82B5" stroke-width="3.5"/>
          <polygon points="65,134 79,134 72,120" fill="#2D82B5"/>
          <text x="42" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B5B7A">木質部</text>
          <text x="42" y="184" text-anchor="middle" font-size="10" fill="#1B5B7A">水分單向</text>
          <!-- Nutrient Arrow (Up & Down) -->
          <line x1="162" y1="130" x2="162" y2="218" stroke="#D97707" stroke-width="3.5"/>
          <polygon points="155,135 169,135 162,121" fill="#D97707"/>
          <polygon points="155,213 169,213 162,227" fill="#D97707"/>
          <text x="193" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">韌皮部</text>
          <text x="193" y="184" text-anchor="middle" font-size="10" fill="#904D00">養分雙向</text>
          <!-- Roots -->
          <path d="M98 222 Q86 248 64 260 M117 222 L117 264 M136 222 Q148 248 170 260" fill="none" stroke="#8C6239" stroke-width="2.5"/>
          <text x="117" y="282" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">根毛（擴大吸水面積）</text>

          <!-- Right Top: Stoma Open -->
          <rect x="238" y="10" width="174" height="136" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="325" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">☀️ 白天：氣孔張開</text>
          <path d="M312 48 Q284 78 312 108 Q304 78 312 48 Z" fill="#5D9E73" stroke="#005235" stroke-width="1.6"/>
          <path d="M338 48 Q366 78 338 108 Q346 78 338 48 Z" fill="#5D9E73" stroke="#005235" stroke-width="1.6"/>
          <ellipse cx="325" cy="78" rx="9" ry="20" fill="#FFFFFF" stroke="#005235" stroke-dasharray="3 2"/>
          <text x="325" y="128" text-anchor="middle" font-size="10.5" fill="#2A5A3E">保衛細胞膨脹 → 加速蒸散</text>

          <!-- Right Bottom: Stoma Closed -->
          <rect x="238" y="158" width="174" height="136" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="325" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">🌙 夜晚：氣孔關閉</text>
          <path d="M323 198 Q298 226 323 254 Z" fill="#8EAB97" stroke="#4A5550" stroke-width="1.5"/>
          <path d="M327 198 Q352 226 327 254 Z" fill="#8EAB97" stroke="#4A5550" stroke-width="1.5"/>
          <text x="325" y="276" text-anchor="middle" font-size="10.5" fill="#6B533C">保衛細胞萎縮 → 鎖住水分</text>
        </svg>`
      },
      {
        id: 'u3-s3',
        num: '重點 03',
        navLabel: '03 心臟與三種血管',
        tag: '循環構造',
        title: '動物怎麼運送血液？心臟四房間與三種血管比較',
        oneLiner: '心臟像雙層幫浦，靠瓣膜防止血倒流；動脈送血出去、靜脈送血回來、微血管負責跟細胞換貨！',
        points: [
          {
            lead: '開放式循環 vs. 閉鎖式循環',
            text: '關鍵就看有沒有 <span class="kw-amber">微血管</span>！蝦子、蝗蟲等昆蟲「沒有」微血管，血液會直接流進體腔，叫 <span class="kw">開放式循環</span>；蚯蚓、魚、蛙和人類「有」微血管，血液全程都在管子裡跑，叫 <span class="kw">閉鎖式循環</span>。'
          },
          {
            lead: '心臟有 4 個房間（上房下室）',
            text: '上面是左、右 <span class="kw">心房</span>（負責收血，連著靜脈），下面是左、右 <span class="kw">心室</span>（負責把血壓出去，連著動脈）。房間之間有 <span class="kw-amber">瓣膜</span>，像單向門防止血液逆流！'
          },
          {
            lead: '三種血管分工超清楚',
            text: '① <span class="kw-amber">動脈</span>：管壁最厚最有彈性、血壓最高，把血帶「離」心臟。<br>② <span class="kw">微血管</span>：只有一層細胞厚、流速最慢，是養分和氣體交換的場所。<br>③ <span class="kw">靜脈</span>：血壓最低、裡面有 <span class="kw-amber">瓣膜</span> 防逆流，把血帶「回」心臟。'
          }
        ],
        tip: '段考必殺題：醫生幫你量脈搏、抽血、打點滴分別是找哪種血管？記住：「摸脈搏」是找動脈（感受心臟搏動）；「抽血、打針」都是找靜脈（位置較淺、血壓低比較容易止血）！',
        diagramCaption: '圖解：左邊為心臟「上房下室」構造（圖上左右與人體相反）；右邊比較三種血管管壁厚度與瓣膜。',
        svg: `<svg viewBox="0 0 420 300" class="w-full h-auto" role="img" aria-label="人體心臟四腔室與三種血管管壁比較圖">
          <!-- Left: Heart 4 Chambers -->
          <rect x="8" y="10" width="214" height="280" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="115" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">心臟四腔（上房下室）</text>
          <text x="115" y="48" text-anchor="middle" font-size="10" fill="#6B726E">注意：看圖時左右與自己相反</text>
          <!-- Right Atrium (viewer left) -->
          <rect x="30" y="64" width="80" height="72" rx="12" fill="#D5E7F5" stroke="#3D7EA6" stroke-width="2"/>
          <text x="70" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#1B4F72">右心房</text>
          <text x="70" y="114" text-anchor="middle" font-size="10" fill="#2E6B8F">接大靜脈</text>
          <!-- Left Atrium (viewer right) -->
          <rect x="120" y="64" width="80" height="72" rx="12" fill="#FCE2DF" stroke="#C94A4A" stroke-width="2"/>
          <text x="160" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#942626">左心房</text>
          <text x="160" y="114" text-anchor="middle" font-size="10" fill="#B03A3A">接肺靜脈</text>
          <!-- Valves -->
          <polygon points="62,139 78,139 70,151" fill="#1B4F72"/>
          <polygon points="152,139 168,139 160,151" fill="#942626"/>
          <!-- Right Ventricle -->
          <rect x="30" y="156" width="80" height="82" rx="14" fill="#B3D4ED" stroke="#1B4F72" stroke-width="2"/>
          <text x="70" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#133852">右心室</text>
          <text x="70" y="212" text-anchor="middle" font-size="10" fill="#1B4F72">壓至肺動脈</text>
          <!-- Left Ventricle (thickest wall) -->
          <rect x="120" y="156" width="80" height="82" rx="14" fill="#F5B7B1" stroke="#942626" stroke-width="3.5"/>
          <text x="160" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#781A1A">左心室</text>
          <text x="160" y="212" text-anchor="middle" font-size="10" fill="#942626">最厚・主動脈</text>
          <text x="115" y="264" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4A5550">▼ 瓣膜只開單邊・防倒流</text>
          <text x="115" y="280" text-anchor="middle" font-size="10" fill="#6B726E">藍＝缺氧血 ｜ 紅＝充氧血</text>

          <!-- Right: 3 Vessels -->
          <rect x="234" y="10" width="178" height="280" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="323" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">三種血管橫切對比</text>
          <!-- Artery -->
          <circle cx="272" cy="84" r="24" fill="#F5B7B1" stroke="#A62B2B" stroke-width="7"/>
          <text x="348" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#A62B2B">動脈</text>
          <text x="348" y="94" text-anchor="middle" font-size="10" fill="#4A5550">壁最厚・血壓高</text>
          <text x="348" y="109" text-anchor="middle" font-size="10" fill="#4A5550">離心（測脈搏）</text>
          <!-- Capillary -->
          <circle cx="272" cy="162" r="14" fill="#FFFDF9" stroke="#005235" stroke-width="1.6"/>
          <text x="348" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">微血管</text>
          <text x="348" y="172" text-anchor="middle" font-size="10" fill="#4A5550">單層細胞最薄</text>
          <text x="348" y="187" text-anchor="middle" font-size="10" fill="#4A5550">物質交換處</text>
          <!-- Vein -->
          <circle cx="272" cy="240" r="24" fill="#D5E7F5" stroke="#2E6B8F" stroke-width="3"/>
          <path d="M262 244 L272 232 L282 244" fill="none" stroke="#1B4F72" stroke-width="2"/>
          <text x="348" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#1B4F72">靜脈</text>
          <text x="348" y="250" text-anchor="middle" font-size="10" fill="#4A5550">有瓣膜防逆流</text>
          <text x="348" y="265" text-anchor="middle" font-size="10" fill="#4A5550">回心（抽血處）</text>
        </svg>`
      },
      {
        id: 'u3-s4',
        num: '重點 04',
        navLabel: '04 血液成分與雙循環',
        tag: '人體循環',
        title: '血液裡面裝了什麼？體循環與肺循環怎麼跑？',
        oneLiner: '血液跑的是「8 字形雙迴路」：肺循環負責去肺部換氧氣，體循環負責把氧氣送到全身！',
        points: [
          {
            lead: '血液 ＝ 血漿（55%）＋ 血球（45%）',
            text: '<span class="kw">血漿</span> 90% 是水，負責運送養分、廢物、二氧化碳與激素。三種血球各司其職：<br>① <span class="kw-amber">紅血球</span>：含血紅素、無細胞核，專責 <span class="kw">運送氧氣</span>。<br>② <span class="kw">白血球</span>：體積最大、有細胞核，負責 <span class="kw">吞噬病菌與免疫</span>。<br>③ <span class="kw">血小板</span>：最小、無細胞核，受傷時幫助 <span class="kw">血液凝固</span>。'
          },
          {
            lead: '體循環（大圈：送氧氣給全身）',
            text: '<span class="kw-amber">左心室</span> → 主動脈 → 全身組織微血管（給出 O₂、收走 CO₂）→ 大靜脈 → <span class="kw">右心房</span>。'
          },
          {
            lead: '肺循環（小圈：去肺部補滿氧氣）',
            text: '<span class="kw">右心室</span> → 肺動脈 → 肺部微血管（排出 CO₂、補滿 O₂）→ 肺靜脈 → <span class="kw-amber">左心房</span>。'
          },
          {
            lead: '淋巴系統：身體的排水溝兼保全隊',
            text: '從微血管滲出的血漿變成組織液，進入淋巴管後叫 <span class="kw">淋巴</span>，經過 <span class="kw">淋巴結</span>（裡面有白血球過濾病菌）後，最後再倒回靜脈送回血液循環！'
          }
        ],
        tip: '大陷阱別掉進去！「動脈血」不一定都是充氧血喔！肺動脈是「離心」所以叫動脈，但它流的是缺氧血；肺靜脈是「回心」所以叫靜脈，但它剛從肺出來，流的是滿滿的「充氧血」！',
        diagramCaption: '圖解：血液沿「肺循環（上）」與「體循環（下）」形成 8 字迴路，紅線代表充氧血、藍線代表缺氧血。',
        svg: `<svg viewBox="0 0 420 315" class="w-full h-auto" role="img" aria-label="人體肺循環與體循環八字路徑及血球圖">
          <!-- Top: Lungs -->
          <rect x="140" y="12" width="140" height="44" rx="12" fill="#E9F3EA" stroke="#005235" stroke-width="1.8"/>
          <text x="210" y="31" text-anchor="middle" font-size="12" font-weight="700" fill="#003823">🫁 肺部微血管</text>
          <text x="210" y="47" text-anchor="middle" font-size="10" fill="#2A5A3E">排 CO₂・吸進 O₂</text>

          <!-- Center: Heart -->
          <rect x="130" y="102" width="76" height="58" rx="8" fill="#D5E7F5" stroke="#2E6B8F" stroke-width="1.8"/>
          <text x="168" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#1B4F72">右心房</text>
          <text x="168" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#133852">右心室</text>
          <rect x="214" y="102" width="76" height="58" rx="8" fill="#FCE2DF" stroke="#C94A4A" stroke-width="1.8"/>
          <text x="252" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#942626">左心房</text>
          <text x="252" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#781A1A">左心室</text>

          <!-- Pulmonary Arrows -->
          <path d="M130 144 L66 144 L66 34 L136 34" fill="none" stroke="#2E6B8F" stroke-width="2.6"/>
          <polygon points="140,34 131,29 131,39" fill="#2E6B8F"/>
          <text x="66" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B4F72" fill-opacity="1">肺動脈</text>
          <text x="66" y="103" text-anchor="middle" font-size="9.5" fill="#2E6B8F">(缺氧血)</text>

          <path d="M280 34 L354 34 L354 118 L294 118" fill="none" stroke="#C94A4A" stroke-width="2.6"/>
          <polygon points="290,118 299,113 299,123" fill="#C94A4A"/>
          <text x="354" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#942626">肺靜脈</text>
          <text x="354" y="95" text-anchor="middle" font-size="9.5" fill="#C94A4A">(充氧血)</text>

          <!-- Bottom: Body Tissues -->
          <rect x="132" y="200" width="156" height="44" rx="12" fill="#FFEDE3" stroke="#D97707" stroke-width="1.8"/>
          <text x="210" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">💪 全身組織微血管</text>
          <text x="210" y="235" text-anchor="middle" font-size="10" fill="#904D00">給出 O₂ 養分・帶走 CO₂</text>

          <!-- Systemic Arrows -->
          <path d="M290 146 L354 146 L354 222 L292 222" fill="none" stroke="#C94A4A" stroke-width="2.6"/>
          <polygon points="288,222 297,217 297,227" fill="#C94A4A"/>
          <text x="354" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="#942626">主動脈</text>

          <path d="M132 222 L66 222 L66 118 L126 118" fill="none" stroke="#2E6B8F" stroke-width="2.6"/>
          <polygon points="130,118 121,113 121,123" fill="#2E6B8F"/>
          <text x="66" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B4F72">大靜脈</text>

          <!-- Bottom Blood Cells Strip -->
          <rect x="10" y="260" width="400" height="44" rx="8" fill="#FFFDF9" stroke="#E2DFD5"/>
          <circle cx="38" cy="282" r="10" fill="#D94A4A"/>
          <text x="54" y="286" font-size="11" font-weight="700" fill="#942626">紅血球(運氧)</text>
          <circle cx="164" cy="282" r="12" fill="#E8F0F8" stroke="#3D7EA6" stroke-width="1.5"/>
          <circle cx="164" cy="282" r="5" fill="#3D7EA6"/>
          <text x="182" y="286" font-size="11" font-weight="700" fill="#1B4F72">白血球(防禦)</text>
          <circle cx="294" cy="282" r="6" fill="#D97707"/>
          <text x="308" y="286" font-size="11" font-weight="700" fill="#904D00">血小板(凝血)</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜動脈、微血管與靜脈構造功能比較',
        headers: ['比較項目', '動脈', '微血管', '靜脈'],
        rows: [
          ['血流方向', '心臟 → 全身或肺（離心）', '動脈 → 靜脈（連接兩端）', '全身或肺 → 心臟（回心）'],
          ['管壁厚度', '最厚且最有彈性', '最薄（僅單層細胞）', '比動脈薄、彈性較小'],
          ['血壓與流速', '血壓最高、流速最快', '流速最慢（方便換氣換養分）', '血壓最低、流速較慢'],
          ['有無瓣膜', '✕ 無（僅心室出口有）', '✕ 無', '✓ 有（防止血液逆流）'],
          ['生活應用', '手腕量脈搏', '組織細胞物質交換', '醫院抽血、打點滴']
        ]
      },
      {
        title: '速查表 2｜三種血球特徵與功能對照',
        headers: ['血球種類', '大小與數量', '成熟後有無細胞核', '主要工作'],
        rows: [
          ['紅血球', '中等、數量最多', '✕ 無（雙凹圓盤狀）', '含血紅素，負責運送氧氣'],
          ['白血球', '體積最大、數量最少', '✓ 有', '變形蟲運動穿出血管，吞噬病菌'],
          ['血小板', '體積最小（細胞碎片）', '✕ 無', '受傷時幫助血液凝固止血']
        ]
      }
    ]
  },

  {
    id: 'u4',
    volume: 'vol1',
    code: '單元 04',
    grade: '第一冊 · 七年級上學期',
    title: '協調作用',
    description: '手碰到燙鍋為什麼來不及想就縮回來？青春期身體變化誰在指揮？連不會走路的植物也會轉頭追太陽！這單元帶你看懂動植物的協調大腦！',
    conceptCount: '5 大圖文重點',
    richSections: [
      {
        id: 'u4-s1',
        num: '重點 01',
        navLabel: '01 刺激與神經系統',
        tag: '神經架構',
        title: '從感覺到動作：神經系統怎麼傳遞訊息？',
        oneLiner: '「受器」像感應器接收刺激，訊息坐神經特快車傳到中樞下指令，再交給「動器」（肌肉或腺體）執行！',
        points: [
          {
            lead: '刺激到反應的固定路線',
            text: '環境變化叫做刺激 → 由 <span class="kw">受器</span>（眼、耳、鼻、舌、皮膚）接收 → 經 <span class="kw">感覺神經元</span> 傳進中樞 → 處理後經 <span class="kw">運動神經元</span> 傳出 → 交給 <span class="kw-amber">動器</span>（肌肉收縮或腺體分泌）做出反應！'
          },
          {
            lead: '神經元＝神經系統的基本零件',
            text: '由兩個部分組成：負責細胞代謝的 <span class="kw">細胞本體</span>（有細胞核），以及拉得長長用來傳遞訊號的 <span class="kw">神經纖維</span>。'
          },
          {
            lead: '中樞神經 vs. 周圍神經',
            text: '<span class="kw-amber">中樞神經</span> 是總司令部，包括 <span class="kw">腦</span> 和 <span class="kw">脊髓</span>；<span class="kw">周圍神經</span> 像全身電線，包括 <span class="kw">12 對腦神經</span> 和 <span class="kw">31 對脊神經</span>。'
          }
        ],
        tip: '常考記憶：動器不只是「肌肉」，也包括「腺體」（例如看到酸梅流口水，動器就是唾腺！）。感覺神經元方向永遠是「傳入中樞」，運動神經元永遠是「傳出到動器」。',
        diagramCaption: '圖解：神經訊息像接力賽一樣單向傳遞，從受器一路交棒到動器完成反應。',
        svg: `<svg viewBox="0 0 420 260" class="w-full h-auto" role="img" aria-label="刺激到反應神經傳導接力路徑與神經元構造圖">
          <text x="14" y="24" font-size="12.5" font-weight="700" fill="#005235">① 訊息傳遞 5 站接力賽</text>
          <rect x="10" y="38" width="400" height="92" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <rect x="20" y="54" width="64" height="58" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="52" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">受器</text>
          <text x="52" y="98" text-anchor="middle" font-size="9.5" fill="#904D00">眼耳皮膚</text>
          <text x="93" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="102" y="54" width="68" height="58" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="136" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">感覺神經</text>
          <text x="136" y="98" text-anchor="middle" font-size="9.5" fill="#2A5A3E">傳入訊號</text>
          <text x="179" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="188" y="54" width="54" height="58" rx="8" fill="#005235"/>
          <text x="215" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">中樞</text>
          <text x="215" y="98" text-anchor="middle" font-size="9.5" fill="#E9F3EA">腦/脊髓</text>
          <text x="251" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="260" y="54" width="68" height="58" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="294" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">運動神經</text>
          <text x="294" y="98" text-anchor="middle" font-size="9.5" fill="#2A5A3E">傳出指令</text>
          <text x="337" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="346" y="54" width="56" height="58" rx="8" fill="#904D00"/>
          <text x="374" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">動器</text>
          <text x="374" y="98" text-anchor="middle" font-size="9.5" fill="#FFEDE3">肌肉腺體</text>

          <!-- Bottom: Neuron -->
          <text x="14" y="156" font-size="12.5" font-weight="700" fill="#005235">② 神經元（神經細胞）構造</text>
          <rect x="10" y="166" width="400" height="84" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <!-- Cell body star -->
          <circle cx="88" cy="206" r="22" fill="#D9A7C7" stroke="#7A4969" stroke-width="2"/>
          <circle cx="88" cy="206" r="8" fill="#7A4969"/>
          <!-- Dendrites -->
          <line x1="68" y1="194" x2="46" y2="180" stroke="#7A4969" stroke-width="2"/>
          <line x1="66" y1="208" x2="42" y2="210" stroke="#7A4969" stroke-width="2"/>
          <line x1="72" y1="224" x2="50" y2="236" stroke="#7A4969" stroke-width="2"/>
          <!-- Axon -->
          <line x1="110" y1="206" x2="328" y2="206" stroke="#7A4969" stroke-width="4"/>
          <line x1="328" y1="206" x2="354" y2="190" stroke="#7A4969" stroke-width="2"/>
          <line x1="328" y1="206" x2="358" y2="206" stroke="#7A4969" stroke-width="2"/>
          <line x1="328" y1="206" x2="354" y2="222" stroke="#7A4969" stroke-width="2"/>
          <text x="88" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="#7A4969">細胞本體（代謝中樞）</text>
          <text x="236" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">神經纖維（拉長傳遞訊息）</text>
          <text x="236" y="232" text-anchor="middle" font-size="10.5" fill="#4A5550">特色：反應快・時效短・作用局部</text>
        </svg>`
      },
      {
        id: 'u4-s2',
        num: '重點 02',
        navLabel: '02 腦部與脊髓反射',
        tag: '中樞神經',
        title: '大腦、小腦、腦幹、脊髓各管什麼？為什麼反射這麼快？',
        oneLiner: '意識動作找「大腦」、平衡找「小腦」、生命維持找「腦幹」；手碰到燙的縮回只經「脊髓」所以超快！',
        points: [
          {
            lead: '中樞神經 4 大主管分工',
            text: '① <span class="kw">大腦</span>（意識中樞）：管思考、記憶、語言、感覺與隨意運動。<br>② <span class="kw">小腦</span>（平衡中樞）：管肌肉協調與身體平衡（鳥類、體操選手特別發達）。<br>③ <span class="kw-amber">腦幹</span>（生命中樞）：管呼吸、心跳、體溫，也管 <span class="kw">頸部以上反射</span>（眨眼、打噴嚏、流口水）。<br>④ <span class="kw">脊髓</span>：當腦和身體的橋梁，並負責 <span class="kw-amber">頸部以下反射</span>（手碰熱鍋縮回、膝跳反射）。'
          },
          {
            lead: '意識反應 vs. 反射作用怎麼分？',
            text: '「看到綠燈過馬路」或「接尺實驗」都需要想一下，一定要經過 <span class="kw">大腦</span>；「手碰熱鍋瞬間縮回」是為了保命，訊號走到 <span class="kw-amber">脊髓</span> 就直接下令縮手，不用等大腦！'
          },
          {
            lead: '為什麼縮手完「才覺得燙」？',
            text: '因為縮手指令走近路（只經脊髓）已經完成了，同時另一條路才把痛覺傳到 <span class="kw">大腦</span>，所以你會「先縮手、下一秒才大喊好燙」！'
          }
        ],
        tip: '段考必出陷阱：不要看到「反射」就全部選脊髓！記住用「脖子」畫一條線：脖子以上（眨眼、瞳孔縮小、咳嗽、吞嚥）是「腦幹」管；脖子以下（縮手、膝跳、腳踩圖釘縮腳）才是「脊髓」管！',
        diagramCaption: '圖解：左邊標示腦與脊髓四大中樞功能；右邊對比「縮手反射（走捷徑）」與「痛覺（傳到大腦）」。',
        svg: `<svg viewBox="0 0 420 300" class="w-full h-auto" role="img" aria-label="大腦小腦腦幹脊髓功能分工與反射路線圖">
          <!-- Left: Brain Diagram -->
          <rect x="8" y="10" width="214" height="280" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="115" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">中樞神經 4 大主管</text>
          <!-- Cerebrum -->
          <path d="M56 116 Q48 64 114 60 Q176 62 174 114 Q166 134 132 130 Q90 134 56 116 Z" fill="#E9F3EA" stroke="#005235" stroke-width="2"/>
          <text x="114" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#003823">大腦</text>
          <text x="114" y="114" text-anchor="middle" font-size="10" fill="#2A5A3E">思考・記憶・意識</text>
          <!-- Cerebellum -->
          <ellipse cx="148" cy="152" rx="28" ry="18" fill="#FFEDE3" stroke="#D97707" stroke-width="1.8"/>
          <text x="148" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">小腦</text>
          <text x="148" y="164" text-anchor="middle" font-size="9" fill="#904D00">平衡協調</text>
          <!-- Brainstem -->
          <rect x="96" y="132" width="28" height="58" rx="10" fill="#F5B7B1" stroke="#A62B2B" stroke-width="1.8"/>
          <text x="60" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">腦幹 ★</text>
          <text x="58" y="176" text-anchor="middle" font-size="9.5" fill="#7D3C3C">生命中樞</text>
          <line x1="84" y1="162" x2="96" y2="162" stroke="#A62B2B" stroke-width="1.2"/>
          <!-- Spinal Cord -->
          <rect x="102" y="192" width="16" height="72" rx="6" fill="#B6DDF0" stroke="#1B5B7A" stroke-width="1.8"/>
          <text x="164" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#1B5B7A">脊髓</text>
          <text x="164" y="242" text-anchor="middle" font-size="9.5" fill="#3B6982">頸部以下反射</text>
          <line x1="118" y1="226" x2="140" y2="226" stroke="#1B5B7A" stroke-width="1.2"/>

          <!-- Right: Reflex vs Conscious -->
          <rect x="234" y="10" width="178" height="280" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="323" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">手碰熱鍋發生什麼事？</text>
          <rect x="250" y="48" width="146" height="96" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="323" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">⚡ 第 1 步：立刻縮手</text>
          <text x="323" y="88" text-anchor="middle" font-size="10.5" fill="#4D2600">手受器 → 感覺神經</text>
          <text x="323" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">→ 脊髓（直接回傳！）</text>
          <text x="323" y="124" text-anchor="middle" font-size="10.5" fill="#4D2600">→ 運動神經 → 肌肉縮回</text>

          <rect x="250" y="160" width="146" height="112" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="323" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">💭 第 2 步：感覺好燙</text>
          <text x="323" y="200" text-anchor="middle" font-size="10.5" fill="#003823">訊號同時往上送</text>
          <text x="323" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">→ 脊髓 → 大腦</text>
          <text x="323" y="236" text-anchor="middle" font-size="10.5" fill="#003823">→ 才大喊「好燙！」</text>
          <text x="323" y="258" text-anchor="middle" font-size="10" font-weight="700" fill="#904D00">所以會先縮手才覺得痛！</text>
        </svg>`
      },
      {
        id: 'u4-s3',
        num: '重點 03',
        navLabel: '03 內分泌系統',
        tag: '激素調節',
        title: '身體裡的化學信差：內分泌系統與 6 大腺體',
        oneLiner: '內分泌腺把「激素（荷爾蒙）」倒進血液裡慢慢送，雖然比神經慢，但影響範圍廣、效果持續超久！',
        points: [
          {
            lead: '腦垂腺：內分泌總指揮',
            text: '不只會分泌 <span class="kw">生長激素</span>（太少變侏儒、太多變巨人），還會發號施令去調控其他內分泌腺的運作！'
          },
          {
            lead: '甲狀腺 ＆ 副甲狀腺（住在脖子附近）',
            text: '<span class="kw">甲狀腺</span> 管全身細胞代謝跟生長（亢進會焦躁消瘦、眼睛凸出；幼年不足會影響智力）；<span class="kw">副甲狀腺</span> 專門管血液裡的 <span class="kw-amber">鈣濃度</span>（太少會抽筋！）。'
          },
          {
            lead: '胰島 ＆ 腎上腺（血糖與危機處理組）',
            text: '<span class="kw">胰島</span> 分泌胰島素（降血糖）和升糖素（升血糖）；<span class="kw-amber">腎上腺</span> 在緊張危急時分泌腎上腺素，讓你心跳飆快、血壓升高、血糖上升、瞬間爆發力大增（像火場搬冰箱！）。'
          },
          {
            lead: '性腺（睪丸與卵巢）',
            text: '男生的睪丸分泌 <span class="kw">雄性激素</span>、女生的卵巢分泌 <span class="kw">雌性激素</span>，讓我們在青春期長出第二性徵（長鬍子、變聲、乳房發育等）。'
          }
        ],
        tip: '超級必考比較：激素只要「極少量」就很有威力，太多或太少都會生病！另外，胰臟同時是消化腺（排胰液到小腸）也是內分泌腺（胰島直接把激素送進血液），身兼兩職！',
        diagramCaption: '圖解：由頭到下整理人體六大內分泌腺的位置與主要功能，一眼背完不搞混。',
        svg: `<svg viewBox="0 0 420 315" class="w-full h-auto" role="img" aria-label="人體六大內分泌腺位置與功能總覽圖">
          <text x="210" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">人體 6 大內分泌腺（激素由血漿運送）</text>
          <!-- Simple Silhouette Center -->
          <circle cx="210" cy="64" r="22" fill="#F2E6DA" stroke="#B89B7A" stroke-width="1.5"/>
          <rect x="198" y="86" width="24" height="18" fill="#F2E6DA"/>
          <rect x="176" y="104" width="68" height="148" rx="22" fill="#F2E6DA" stroke="#B89B7A" stroke-width="1.5"/>
          <!-- Gland Dots -->
          <circle cx="210" cy="62" r="5" fill="#7A4969"/>
          <circle cx="210" cy="96" r="6" fill="#005235"/>
          <circle cx="204" cy="96" r="2.5" fill="#D97707"/><circle cx="216" cy="96" r="2.5" fill="#D97707"/>
          <circle cx="194" cy="154" r="5" fill="#C94A4A"/><circle cx="226" cy="154" r="5" fill="#C94A4A"/>
          <ellipse cx="210" cy="182" rx="14" ry="6" fill="#D97707"/>
          <circle cx="200" cy="232" r="5.5" fill="#3D85A8"/><circle cx="220" cy="232" r="5.5" fill="#3D85A8"/>

          <!-- Left Cards -->
          <rect x="10" y="42" width="144" height="48" rx="8" fill="#FFFDF9" stroke="#7A4969"/>
          <text x="82" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7A4969">1. 腦垂腺（總指揮）</text>
          <text x="82" y="80" text-anchor="middle" font-size="10" fill="#4A5550">分泌生長激素・控他腺</text>
          <line x1="154" y1="62" x2="204" y2="62" stroke="#7A4969" stroke-width="1.3"/>

          <rect x="10" y="130" width="144" height="50" rx="8" fill="#FFF5F5" stroke="#C94A4A"/>
          <text x="82" y="151" text-anchor="middle" font-size="11.5" font-weight="700" fill="#A62B2B">4. 腎上腺（應付危機）</text>
          <text x="82" y="169" text-anchor="middle" font-size="10" fill="#7D3C3C">升血糖・心跳快・激發潛能</text>
          <line x1="154" y1="154" x2="188" y2="154" stroke="#C94A4A" stroke-width="1.3"/>

          <rect x="10" y="210" width="144" height="50" rx="8" fill="#EEF6FB" stroke="#3D85A8"/>
          <text x="82" y="231" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B5B7A">6. 性腺（睪丸/卵巢）</text>
          <text x="82" y="249" text-anchor="middle" font-size="10" fill="#3B6982">管第二性徵與生殖功能</text>
          <line x1="154" y1="232" x2="194" y2="232" stroke="#3D85A8" stroke-width="1.3"/>

          <!-- Right Cards -->
          <rect x="266" y="48" width="144" height="50" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="338" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">2. 甲狀腺（促代謝）</text>
          <text x="338" y="87" text-anchor="middle" font-size="10" fill="#2A5A3E">調節細胞代謝與生長</text>
          <line x1="217" y1="92" x2="266" y2="74" stroke="#005235" stroke-width="1.3"/>

          <rect x="266" y="108" width="144" height="50" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="338" y="129" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">3. 副甲狀腺（控血鈣）</text>
          <text x="338" y="147" text-anchor="middle" font-size="10" fill="#7D4912">維持血液鈣濃度平衡</text>
          <line x1="218" y1="98" x2="266" y2="132" stroke="#D97707" stroke-width="1.3"/>

          <rect x="266" y="172" width="144" height="58" rx="8" fill="#FFFDF9" stroke="#D97707"/>
          <text x="338" y="193" text-anchor="middle" font-size="11.5" font-weight="700" fill="#904D00">5. 胰島（血糖大管家）</text>
          <text x="338" y="210" text-anchor="middle" font-size="10" fill="#005235">胰島素：降血糖</text>
          <text x="338" y="224" text-anchor="middle" font-size="10" fill="#A62B2B">升糖素：升血糖</text>
          <line x1="224" y1="184" x2="266" y2="198" stroke="#D97707" stroke-width="1.3"/>

          <rect x="10" y="272" width="400" height="32" rx="8" fill="#E9F3EA"/>
          <text x="210" y="292" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">內分泌特色：靠血漿運送・反應較慢・但影響範圍廣、持續久！</text>
        </svg>`
      },
      {
        id: 'u4-s4',
        num: '重點 04',
        navLabel: '04 動物的行為',
        tag: '行為分類',
        title: '天生就會 vs. 後天學會：動物的兩大行為',
        oneLiner: '不用教就會的叫「本能行為」（例如飛蛾撲火、蜘蛛結網）；要練習才會的叫「學習行為」（跟大腦發達度有關）！',
        points: [
          {
            lead: '本能行為：寫在基因裡，天生就會！',
            text: '完全不用爸媽教就會做，而且常跟 <span class="kw">內分泌激素</span> 有關！例如：鮭魚洄游、候鳥遷徙、孔雀開屏求偶、蜘蛛織網，以及像飛蛾撲火（正趨光性）、蚯蚓鑽暗處（負趨光性）這種 <span class="kw-amber">趨性</span>。'
          },
          {
            lead: '學習行為：大腦越聰明，越會學！',
            text: '需要靠後天嘗試與練習才會的動作，通常 <span class="kw">大腦越發達</span> 的動物學習力越強。像人類讀書寫字、騎腳踏車、小狗握手、老鼠走迷宮都屬於學習行為！'
          }
        ],
        tip: '常考區分：「趨性」是動物會朝向或遠離刺激移動（例如飛蛾正趨光性、蟑螂負趨光性），屬於本能行為；植物不會走路，所以植物朝向陽光彎曲叫「向性」，不叫趨性！',
        diagramCaption: '圖解：用「天生就會 vs. 後天練習」一眼區分本能行為與學習行為。',
        svg: `<svg viewBox="0 0 420 230" class="w-full h-auto" role="img" aria-label="本能行為與學習行為比較圖">
          <rect x="10" y="14" width="192" height="200" rx="12" fill="#E9F3EA" stroke="#005235" stroke-width="1.6"/>
          <text x="106" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#003823">🧬 本能行為</text>
          <rect x="26" y="54" width="160" height="26" rx="13" fill="#005235"/>
          <text x="106" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">天生就會・不用學習</text>
          <text x="26" y="106" font-size="11.5" font-weight="700" fill="#003823">• 趨性（飛蛾正趨光）</text>
          <text x="26" y="130" font-size="11.5" font-weight="700" fill="#003823">• 遷徙與鮭魚洄游</text>
          <text x="26" y="154" font-size="11.5" font-weight="700" fill="#003823">• 求偶（受性激素影響）</text>
          <text x="26" y="178" font-size="11.5" font-weight="700" fill="#003823">• 蜘蛛結網、蜜蜂跳舞</text>
          <text x="106" y="203" text-anchor="middle" font-size="10.5" fill="#2A5A3E">部分受內分泌系統調控</text>

          <rect x="218" y="14" width="192" height="200" rx="12" fill="#FFEDE3" stroke="#D97707" stroke-width="1.6"/>
          <text x="314" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#4D2600">🧠 學習行為</text>
          <rect x="234" y="54" width="160" height="26" rx="13" fill="#904D00"/>
          <text x="314" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">後天練習・經驗累積</text>
          <text x="234" y="106" font-size="11.5" font-weight="700" fill="#4D2600">• 人類讀書、寫字、算數</text>
          <text x="234" y="130" font-size="11.5" font-weight="700" fill="#4D2600">• 騎腳踏車、彈鋼琴</text>
          <text x="234" y="154" font-size="11.5" font-weight="700" fill="#4D2600">• 老鼠學走迷宮找食物</text>
          <text x="234" y="178" font-size="11.5" font-weight="700" fill="#4D2600">• 黑猩猩用樹枝釣白蟻</text>
          <text x="314" y="203" text-anchor="middle" font-size="10.5" fill="#904D00">大腦愈發達・學習力愈強</text>
        </svg>`
      },
      {
        id: 'u4-s5',
        num: '重點 05',
        navLabel: '05 植物的感應',
        tag: '植物感應',
        title: '植物沒有神經，怎麼會追陽光、還能秒夾昆蟲？',
        oneLiner: '植物感應分兩派：靠「生長素」慢慢彎的叫向性；靠「細胞水分變化」瞬間動的叫膨壓運動！',
        points: [
          {
            lead: '向性（受生長素影響、反應慢）',
            text: '光線或重力會讓 <span class="kw">生長素</span> 分布不均，導致兩邊長得不一樣快而彎曲！<br>• <span class="kw">莖</span>：向光性（朝陽光彎）、背地性（往上長）、向觸性（葡萄藤纏繞）。<br>• <span class="kw">根</span>：背光性、向地性（往土裡鑽）、向溼性（朝有水處長）。'
          },
          {
            lead: '為什麼莖會朝太陽彎？（必考原理！）',
            text: '太陽照到左邊時，生長素會偷偷躲到 <span class="kw-amber">背光側（右邊）</span>，結果右邊長得比左邊快，整根莖就被推著 <span class="kw">往太陽方向彎</span> 過去了！'
          },
          {
            lead: '膨壓運動（受水分進出影響、反應超快！）',
            text: '跟生長素完全無關，而是細胞瞬間失水或吸水改變膨壓！必背 4 大例子：<span class="kw-amber">含羞草觸發運動</span>、<span class="kw-amber">酢漿草睡眠運動</span>、<span class="kw-amber">捕蠅草捕蟲運動</span>，還有 <span class="kw">氣孔開閉</span>。'
          },
          {
            lead: '開花跟日照長短也有關',
            text: '有些植物會看「白天長短」決定何時開花，例如秋冬開花的菊花是短日照植物，夏天開花的鳳仙花是長日照植物。'
          }
        ],
        tip: '大考送分題必分清楚：跟「生長」有關、動很慢 → 向性（向光、向地、向觸、向溼）；跟「水分」有關、動很快（會合起來又打開）→ 膨壓運動（含羞草、捕蠅草、酢漿草、氣孔）！',
        diagramCaption: '圖解：左邊拆解莖向光彎曲的生長素秘密；右邊彙整四大跟水分有關的膨壓運動。',
        svg: `<svg viewBox="0 0 420 290" class="w-full h-auto" role="img" aria-label="植物向光性生長素原理與膨壓運動對比圖">
          <!-- Left: Phototropism -->
          <rect x="8" y="10" width="214" height="270" rx="10" fill="#F9FCF9" stroke="#C8DFD0"/>
          <text x="115" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">① 向性（慢・生長素分布不均）</text>
          <!-- Sun left -->
          <circle cx="44" cy="70" r="16" fill="#F5B041"/>
          <text x="44" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4D2600">陽光</text>
          <line x1="64" y1="78" x2="90" y2="90" stroke="#D97707" stroke-width="2" stroke-dasharray="3 2"/>
          <!-- Bending Stem -->
          <path d="M116 230 Q116 150 86 96" fill="none" stroke="#2E8B57" stroke-width="22" stroke-linecap="round"/>
          <!-- Auxin dots on right (shaded) side -->
          <circle cx="122" cy="180" r="3.5" fill="#FFEDE3"/>
          <circle cx="120" cy="156" r="3.5" fill="#FFEDE3"/>
          <circle cx="112" cy="134" r="3.5" fill="#FFEDE3"/>
          <circle cx="102" cy="112" r="3.5" fill="#FFEDE3"/>
          <text x="48" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#4A5550">向光側</text>
          <text x="48" y="162" text-anchor="middle" font-size="10" fill="#4A5550">長較慢</text>
          <text x="172" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">背光側</text>
          <text x="172" y="155" text-anchor="middle" font-size="10" fill="#904D00">生長素多</text>
          <text x="172" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#005235">長比較快！</text>
          <text x="115" y="256" text-anchor="middle" font-size="10.5" font-weight="700" fill="#003823">結果：莖被推著朝陽光彎曲</text>
          <text x="115" y="272" text-anchor="middle" font-size="10" fill="#4A5550">（根剛好相反：向地・背光）</text>

          <!-- Right: Turgor Movements -->
          <rect x="234" y="10" width="178" height="270" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="323" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#904D00">② 膨壓運動（快・靠水分）</text>
          <rect x="248" y="48" width="150" height="44" rx="8" fill="#E9F3EA"/>
          <text x="323" y="67" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">🌿 含羞草（觸發運動）</text>
          <text x="323" y="83" text-anchor="middle" font-size="10" fill="#2A5A3E">一碰失水就合起來</text>

          <rect x="248" y="102" width="150" height="44" rx="8" fill="#FFEDE3"/>
          <text x="323" y="121" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4D2600">🪰 捕蠅草（捕蟲運動）</text>
          <text x="323" y="137" text-anchor="middle" font-size="10" fill="#904D00">昆蟲碰到瞬間夾緊</text>

          <rect x="248" y="156" width="150" height="44" rx="8" fill="#E9F3EA"/>
          <text x="323" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">🍀 酢漿草（睡眠運動）</text>
          <text x="323" y="191" text-anchor="middle" font-size="10" fill="#2A5A3E">白天張開、晚上閉合</text>

          <rect x="248" y="210" width="150" height="44" rx="8" fill="#EEF6FB"/>
          <text x="323" y="229" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B5B7A">💧 氣孔開閉</text>
          <text x="323" y="245" text-anchor="middle" font-size="10" fill="#3B6982">保衛細胞吸水張、失水閉</text>
          <text x="323" y="272" text-anchor="middle" font-size="10" font-weight="700" fill="#A62B2B">✕ 跟生長素完全無關！</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜神經系統 vs. 內分泌系統比較',
        headers: ['比較項目', '神經系統', '內分泌系統'],
        rows: [
          ['傳遞方式', '神經元（電化學訊號）', '血液中的血漿（激素／荷爾蒙）'],
          ['作用速度', '非常快（像傳簡訊）', '較慢（像寄平信）'],
          ['作用範圍', '局部特定部位', '廣泛影響多個器官或全身'],
          ['持續時間', '短暫（做完就停）', '持久（影響數小時甚至數年）'],
          ['生活舉例', '手碰熱水縮回、看到紅燈煞車', '青春期發育、血糖與代謝調節']
        ]
      },
      {
        title: '速查表 2｜中樞神經四大部位功能速查',
        headers: ['中樞部位', '別稱', '主要負責的工作'],
        rows: [
          ['大腦', '意識中樞', '思考、記憶、語言、感覺、做決定與隨意動作'],
          ['小腦', '平衡中樞', '協調全身肌肉、維持身體平衡'],
          ['腦幹', '生命中樞', '控制呼吸與心跳，並管「頸部以上反射」（眨眼、吞嚥、打噴嚏）'],
          ['脊髓', '反射與傳導橋梁', '連接腦與周圍神經，並管「頸部以下反射」（縮手、膝跳）']
        ]
      }
    ]
  },

  {
    id: 'u5',
    volume: 'vol1',
    code: '單元 05',
    grade: '第一冊 · 七年級上學期',
    title: '恆定性',
    description: '外面 38 度酷暑還是 10 度寒流，人體為什麼總能維持在 36～37°C？血糖、水分、呼吸和排尿又是怎麼自動平衡的？一次看懂身體的自動恆溫系統！',
    conceptCount: '5 大圖文重點',
    richSections: [
      {
        id: 'u5-s1',
        num: '重點 01',
        navLabel: '01 血糖的恆定',
        tag: '血糖調節',
        title: '吃飽飯跟肚子餓時，血糖怎麼自動回到安全值？',
        oneLiner: '肝臟是身體的「糖果倉庫（肝糖）」：吃太飽就找胰島素把糖存起來；肚子餓就找升糖素把糖領出來花！',
        points: [
          {
            lead: '血糖是什麼？存在哪裡？',
            text: '血糖就是血液裡的 <span class="kw">葡萄糖</span>，是細胞主要的燃料；用不完的糖會打包成 <span class="kw">肝糖</span>，存在 <span class="kw-amber">肝細胞</span> 和 <span class="kw-amber">肌肉細胞</span> 裡備用。'
          },
          {
            lead: '吃飽後血糖飆高 → 胰島素出動（降血糖）',
            text: '剛吃完便當血糖上升，胰島分泌 <span class="kw">胰島素</span>，催促細胞快點用掉葡萄糖，並把多餘的轉成肝糖存起來，讓血糖降回正常！'
          },
          {
            lead: '飢餓或緊張時 → 升糖素＆腎上腺素出動（升血糖）',
            text: '太久沒吃飯血糖過低，胰島分泌 <span class="kw-amber">升糖素</span> 把肝糖拆回葡萄糖釋入血液；遇到緊急危險時，<span class="kw-amber">腎上腺素</span> 也會火速拆肝糖，給你滿滿能量逃跑！'
          }
        ],
        tip: '段考必考：如果胰島素分泌不足，多餘葡萄糖進不了細胞、會跟著尿液排出來，這就是「糖尿病」！記得「降血糖只有胰島素一位」，「升血糖有升糖素跟腎上腺素兩位」！',
        diagramCaption: '圖解：血糖像蹺蹺板，靠胰島素（降）與升糖素／腎上腺素（升）雙向微調保持平衡。',
        svg: `<svg viewBox="0 0 420 265" class="w-full h-auto" role="img" aria-label="人體血糖恆定蹺蹺板調節圖">
          <text x="210" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#005235">血糖恆定：存進肝糖 vs. 領出肝糖</text>
          <!-- High Blood Sugar Box -->
          <rect x="14" y="42" width="160" height="74" rx="10" fill="#FFF5F5" stroke="#C94A4A" stroke-width="1.6"/>
          <text x="94" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#A62B2B">🍚 飽餐後：血糖升高</text>
          <text x="94" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">→ 胰島素分泌</text>
          <text x="94" y="104" text-anchor="middle" font-size="10" fill="#4A5550">葡萄糖存成「肝糖」</text>

          <!-- Low Blood Sugar Box -->
          <rect x="246" y="42" width="160" height="74" rx="10" fill="#EEF6FB" stroke="#3D85A8" stroke-width="1.6"/>
          <text x="326" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#1B5B7A">🏃 飢餓／緊張：血糖偏低</text>
          <text x="326" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">→ 升糖素・腎上腺素</text>
          <text x="326" y="104" text-anchor="middle" font-size="10" fill="#4A5550">拆「肝糖」回葡萄糖</text>

          <!-- Arrows to Center Normal -->
          <line x1="94" y1="116" x2="152" y2="162" stroke="#005235" stroke-width="2.5"/>
          <polygon points="156,165 146,163 153,155" fill="#005235"/>
          <text x="94" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#005235">降血糖</text>

          <line x1="326" y1="116" x2="268" y2="162" stroke="#D97707" stroke-width="2.5"/>
          <polygon points="264,165 274,163 267,155" fill="#D97707"/>
          <text x="326" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#904D00">升血糖</text>

          <!-- Center Normal Pill -->
          <rect x="136" y="168" width="148" height="44" rx="22" fill="#005235"/>
          <text x="210" y="195" text-anchor="middle" font-size="13.5" font-weight="700" fill="#FFFFFF">✓ 維持正常血糖</text>

          <!-- Footer Storage Note -->
          <rect x="14" y="226" width="392" height="30" rx="8" fill="#FFEDE3"/>
          <text x="210" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">倉庫位置：肝臟（肝細胞）＆ 肌肉細胞內的「肝糖」</text>
        </svg>`
      },
      {
        id: 'u5-s2',
        num: '重點 02',
        navLabel: '02 水分的恆定',
        tag: '水分平衡',
        title: '陸地這麼乾，動植物怎麼防止自己變成木乃伊？',
        oneLiner: '水有進就有出！陸地生物全都演化出「防漏水外衣」來鎖住體內水分！',
        points: [
          {
            lead: '植物的水分收支與防漏裝備',
            text: '由 <span class="kw">根</span> 吸水；大部分從葉片氣孔 <span class="kw">蒸散</span> 出去（晚上濕度高時，少部分會從葉緣擠出水珠叫 <span class="kw-amber">泌液作用</span>）。植物靠 <span class="kw">葉片角質層</span> 和木本莖的 <span class="kw">樹皮</span> 防止水分蒸發。'
          },
          {
            lead: '人類的水分收支',
            text: '靠喝水、吃食物補充水分；主要透過 <span class="kw">排尿</span> 排出，另外流汗、呼氣、排便也會散失水分。缺水時腦部會發出「口渴」訊號叫你喝水，同時減少尿量！'
          },
          {
            lead: '陸生動物的 3 大防漏水裝備（必背！）',
            text: '① <span class="kw">昆蟲</span>：外骨骼。<br>② <span class="kw">爬蟲類</span>（蛇、龜、鱷魚）：鱗片或骨板。<br>③ <span class="kw">人類（哺乳類）</span>：皮膚最外層的角質層。'
          }
        ],
        tip: '生活小知識：早上在草葉邊緣看到的晶瑩小水珠，不只是露水，很多時候是因為夜晚氣孔關閉、土壤水分充足，植物靠「泌液作用」從葉緣吐出來的水滴喔！',
        diagramCaption: '圖解：對比植物與人類的水分進出途徑，以及各類陸生生物防止水分散失的構造。',
        svg: `<svg viewBox="0 0 420 270" class="w-full h-auto" role="img" aria-label="植物與動物水分恆定及防止水分散失構造圖">
          <!-- Plant -->
          <rect x="10" y="12" width="194" height="176" rx="10" fill="#F2F9F3" stroke="#BCDAC4"/>
          <text x="107" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">🌿 植物水分管理</text>
          <text x="24" y="64" font-size="11.5" font-weight="700" fill="#1B5B7A">進水：根毛吸收</text>
          <text x="24" y="90" font-size="11.5" font-weight="700" fill="#904D00">出水：氣孔蒸散（主要）</text>
          <text x="24" y="110" font-size="10.5" fill="#6B533C">　　　葉緣泌液（少部分）</text>
          <rect x="22" y="128" width="170" height="46" rx="8" fill="#FFFFFF" stroke="#005235" stroke-opacity="0.3"/>
          <text x="107" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#003823">🛡️ 防水散失構造</text>
          <text x="107" y="165" text-anchor="middle" font-size="10.5" fill="#2A5A3E">葉的角質層・木本樹皮</text>

          <!-- Human -->
          <rect x="216" y="12" width="194" height="176" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="313" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">💧 人類水分管理</text>
          <text x="230" y="64" font-size="11.5" font-weight="700" fill="#1B5B7A">進水：飲水、食物</text>
          <text x="230" y="90" font-size="11.5" font-weight="700" fill="#904D00">出水：排尿（主要）</text>
          <text x="230" y="110" font-size="10.5" fill="#6B533C">　　　排汗、呼氣、排便</text>
          <rect x="228" y="128" width="170" height="46" rx="8" fill="#FFEDE3"/>
          <text x="313" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#4D2600">🧠 缺水自動調節</text>
          <text x="313" y="165" text-anchor="middle" font-size="10.5" fill="#904D00">產生口渴感・減少排尿量</text>

          <!-- Bottom 3 Animals Waterproof -->
          <rect x="10" y="200" width="400" height="58" rx="10" fill="#E9F3EA" stroke="#005235" stroke-opacity="0.3"/>
          <text x="210" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">陸生動物「鎖水裝備」速背</text>
          <text x="78" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4D2600">🪲 昆蟲：外骨骼</text>
          <text x="210" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="#005235">🐊 爬蟲類：鱗片/骨板</text>
          <text x="342" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B5B7A">🧑 人類：皮膚角質</text>
        </svg>`
      },
      {
        id: 'u5-s3',
        num: '重點 03',
        navLabel: '03 體溫的恆定',
        tag: '體溫調節',
        title: '為什麼冬天要吃熱食發抖、夏天狂流汗？內溫 vs. 外溫動物',
        oneLiner: '鳥類和哺乳類自帶暖氣機（內溫動物），靠下視丘維持固定體溫；魚、青蛙、蛇則是看天氣溫度（外溫動物）！',
        points: [
          {
            lead: '內溫（恆溫）動物：鳥類、哺乳類',
            text: '體溫主要來自自己細胞代謝產熱，大腦下方的 <span class="kw">下視丘</span> 就像冷氣控溫器，讓體溫穩定維持在固定範圍（例如人類約 36～37°C）。'
          },
          {
            lead: '外溫（變溫）動物：魚類、兩生類、爬蟲類',
            text: '體溫主要受環境影響，所以冬天常看到烏龜、蜥蜴跑出來 <span class="kw-amber">曬太陽</span> 取暖，天氣太冷時甚至會躲起來冬眠。'
          },
          {
            lead: '人類天氣熱 vs. 天氣冷的自動反應',
            text: '• <span class="kw-amber">太熱要散熱</span>：皮膚血管 <span class="kw-amber">擴張</span>（臉紅紅）、大量 <span class="kw-amber">流汗</span>（蒸發帶走熱）、食慾下降。<br>• <span class="kw">太冷要產熱＆保暖</span>：皮膚血管 <span class="kw">收縮</span>（臉色發白）、肌肉 <span class="kw">顫抖</span> 產熱、食慾變好想吃熱食！'
          }
        ],
        tip: '超常考圖表題：給你一條「幾乎水平」的體溫線跟一條「隨氣溫上下波浪起伏」的線，記住：平平那條是「內溫動物（鳥、人、鯨魚）」；跟著環境上下震盪那條是「外溫動物（青蛙、蛇、魚）」！',
        diagramCaption: '圖解：左邊呈現內溫與外溫動物的體溫曲線差異；右邊列出人體炎熱散熱與寒冷產熱的調節方式。',
        svg: `<svg viewBox="0 0 420 270" class="w-full h-auto" role="img" aria-label="內溫動物與外溫動物體溫曲線及人體調節機制圖">
          <!-- Left: Graph -->
          <rect x="10" y="12" width="204" height="246" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <text x="112" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#005235">體溫隨環境溫度變化圖</text>
          <line x1="40" y1="208" x2="196" y2="208" stroke="#555" stroke-width="1.5"/>
          <line x1="40" y1="208" x2="40" y2="58" stroke="#555" stroke-width="1.5"/>
          <text x="26" y="70" font-size="10" fill="#4A5550">40°</text>
          <text x="26" y="140" font-size="10" fill="#4A5550">20°</text>
          <text x="118" y="226" text-anchor="middle" font-size="10" fill="#4A5550">環境溫度（冷 → 熱）</text>
          <!-- Endotherm Line -->
          <line x1="44" y1="84" x2="190" y2="82" stroke="#C94A4A" stroke-width="3"/>
          <text x="118" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">內溫動物（鳥・哺乳）</text>
          <!-- Ectotherm Line -->
          <path d="M44 188 L190 98" fill="none" stroke="#2D82B5" stroke-width="3" stroke-dasharray="6 3"/>
          <text x="134" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#1B5B7A">外溫動物</text>
          <text x="134" y="184" text-anchor="middle" font-size="10" fill="#3B6982">(魚・兩生・爬蟲)</text>
          <text x="112" y="246" text-anchor="middle" font-size="10" fill="#6B726E">內溫靠下視丘調節體溫</text>

          <!-- Right: Hot vs Cold -->
          <rect x="226" y="12" width="184" height="118" rx="10" fill="#FFF5F0" stroke="#E6B89C"/>
          <text x="318" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#A62B2B">☀️ 太熱時（加速散熱）</text>
          <text x="242" y="60" font-size="11" fill="#4D2600">• 皮膚血管「擴張」（血多）</text>
          <text x="242" y="82" font-size="11" fill="#4D2600">• 汗腺大量「排汗」蒸發</text>
          <text x="242" y="104" font-size="11" fill="#4D2600">• 食慾減退、活動量降低</text>

          <rect x="226" y="140" width="184" height="118" rx="10" fill="#EEF6FB" stroke="#A9CEE3"/>
          <text x="318" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#1B5B7A">❄️ 太冷時（產熱＋保暖）</text>
          <text x="242" y="188" font-size="11" fill="#133852">• 皮膚血管「收縮」（少散熱）</text>
          <text x="242" y="210" font-size="11" fill="#133852">• 肌肉「顫抖」快速產熱</text>
          <text x="242" y="232" font-size="11" fill="#133852">• 食慾增加、代謝加快</text>
        </svg>`
      },
      {
        id: 'u5-s4',
        num: '重點 04',
        navLabel: '04 呼吸作用與呼吸運動',
        tag: '氣體恆定',
        title: '「呼吸作用」跟「吸氣呼氣」不一樣！胸腔怎麼幫肺抽氣？',
        oneLiner: '呼吸作用是細胞粒線體在發電（動植物整天都在做）；呼吸運動則是橫膈與肋骨幫肺把空氣吸進來、吐出去！',
        points: [
          {
            lead: '呼吸作用：每個活細胞都在發電！',
            text: '在 <span class="kw">粒線體</span> 裡進行：<span class="kw-amber">葡萄糖 ＋ 氧氣 → 能量 ＋ 水 ＋ 二氧化碳</span>。注意！不管白天還是晚上，動物和植物 <span class="kw">24 小時都在行呼吸作用</span>！'
          },
          {
            lead: '各類生物的換氣器官',
            text: '植物靠葉的 <span class="kw">氣孔</span>、莖的 <span class="kw">皮孔</span> 與根表皮；水生動物用 <span class="kw">鰓</span>；陸生脊椎動物（包含海裡的鯨魚海豚！）用 <span class="kw">肺</span>；蚯蚓用濕潤的 <span class="kw">皮膚</span>；昆蟲用 <span class="kw">氣管</span>。'
          },
          {
            lead: '肺自己不會動！靠「肋骨」和「橫膈」幫它抽氣',
            text: '• <span class="kw">吸氣</span>：肋骨 <span class="kw">上舉</span> ＋ 橫膈 <span class="kw">下降</span> → 胸腔體積變大 → 內部壓力變小 → 空氣自動灌進肺裡！<br>• <span class="kw-amber">呼氣</span>：肋骨 <span class="kw-amber">下降</span> ＋ 橫膈 <span class="kw-amber">上升</span> → 胸腔體積變小 → 內部壓力變大 → 把氣擠出去！'
          },
          {
            lead: '誰決定你喘不喘？（腦幹看的是 CO₂！）',
            text: '跑步時血液裡 <span class="kw-amber">二氧化碳濃度升高</span>，被 <span class="kw">腦幹</span> 偵測到，腦幹就會立刻命令你加快呼吸把多餘的 CO₂ 吐掉！'
          }
        ],
        tip: '三大必考陷阱：① 促使呼吸加快的主要刺激是血液「二氧化碳太高」，不是氧氣太少！② 肺臟本身沒有肌肉，是被胸腔壓力變化被動撐大或壓扁的！③ 測呼出氣體：用「氯化亞鈷試紙（藍→粉紅）」測水氣，用「澄清石灰水（變混濁）」測二氧化碳！',
        diagramCaption: '圖解：對比吸氣與呼氣時，肋骨與橫膈的移動方向、胸腔大小與氣流方向。',
        svg: `<svg viewBox="0 0 420 310" class="w-full h-auto" role="img" aria-label="人體吸氣與呼氣胸腔肋骨橫膈變化對比圖">
          <!-- Inhale -->
          <rect x="8" y="10" width="196" height="236" rx="10" fill="#F2F9F3" stroke="#005235" stroke-width="1.6"/>
          <text x="106" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">🌬️ 吸氣（空氣灌入）</text>
          <!-- Air arrow in -->
          <line x1="106" y1="44" x2="106" y2="72" stroke="#1B5B7A" stroke-width="3"/>
          <polygon points="100,68 112,68 106,78" fill="#1B5B7A"/>
          <!-- Expanded Chest -->
          <rect x="52" y="78" width="108" height="84" rx="22" fill="#D5EEF9" stroke="#1B5B7A" stroke-width="2"/>
          <text x="106" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#133852">胸腔變大</text>
          <text x="106" y="132" text-anchor="middle" font-size="11" fill="#1B5B7A">壓力變小</text>
          <!-- Ribs up arrows -->
          <text x="32" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">↖</text>
          <text x="180" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">↗</text>
          <!-- Flat diaphragm -->
          <path d="M56 164 Q106 172 156 164" fill="none" stroke="#904D00" stroke-width="4"/>
          <text x="106" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">↓ 橫膈下降變平</text>
          <text x="106" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#005235">↑ 肋骨上舉外擴</text>
          <text x="106" y="232" text-anchor="middle" font-size="10.5" fill="#4A5550">肺被撐開 → 吸進空氣</text>

          <!-- Exhale -->
          <rect x="216" y="10" width="196" height="236" rx="10" fill="#FFF8F2" stroke="#D97707" stroke-width="1.6"/>
          <text x="314" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">💨 呼氣（氣體擠出）</text>
          <!-- Air arrow out -->
          <line x1="314" y1="74" x2="314" y2="46" stroke="#C94A4A" stroke-width="3"/>
          <polygon points="308,50 320,50 314,40" fill="#C94A4A"/>
          <!-- Smaller Chest -->
          <rect x="272" y="84" width="84" height="72" rx="18" fill="#FFEDE3" stroke="#904D00" stroke-width="2"/>
          <text x="314" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4D2600">胸腔變小</text>
          <text x="314" y="132" text-anchor="middle" font-size="11" fill="#904D00">壓力變大</text>
          <!-- Ribs down arrows -->
          <text x="252" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">↘</text>
          <text x="376" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#904D00">↙</text>
          <!-- Curved up diaphragm -->
          <path d="M276 164 Q314 142 352 164" fill="none" stroke="#904D00" stroke-width="4"/>
          <text x="314" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#904D00">↑ 橫膈上升拱起</text>
          <text x="314" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#A62B2B">↓ 肋骨下降內縮</text>
          <text x="314" y="232" text-anchor="middle" font-size="10.5" fill="#6B533C">肺受壓迫 → 排出氣體</text>

          <!-- Bottom Equation -->
          <rect x="8" y="258" width="404" height="40" rx="8" fill="#E9F3EA"/>
          <text x="210" y="283" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">細胞呼吸作用（粒線體）：葡萄糖 ＋ 氧氣 → 能量 ＋ 水 ＋ 二氧化碳</text>
        </svg>`
      },
      {
        id: 'u5-s5',
        num: '重點 05',
        navLabel: '05 排泄與含氮廢物',
        tag: '泌尿排泄',
        title: '身體垃圾怎麼清？三種含氮廢物與人體泌尿系統',
        oneLiner: '蛋白質代謝會產生有毒的「含氮廢物」：住水裡的直接排氨，人類先在肝臟改成尿素再由腎臟排尿，鳥跟昆蟲改成尿酸最省水！',
        points: [
          {
            lead: '什麼才叫「排泄」？',
            text: '把「細胞代謝產生的廢物」（水、二氧化碳、氨、尿素、鹽類）排出體外才叫 <span class="kw">排泄作用</span>！排尿、排汗、呼氣都算排泄；但排便只是排出沒消化的食物殘渣，叫做「排遺」。'
          },
          {
            lead: '三種含氮廢物：毒性跟需水量成正比！',
            text: '① <span class="kw-amber">氨（毒性最強）</span>：需要大量水稀釋，所以魚類、單細胞、蝌蚪直接排進水裡。<br>② <span class="kw">尿素（毒性中等）</span>：哺乳類（人類）與青蛙成體，溶在水裡變成尿液排出。<br>③ <span class="kw">尿酸（毒性最弱）</span>：最省水！陸生昆蟲、鳥類、爬蟲類會混在糞便裡排掉（鳥屎白白的就是尿酸！）。'
          },
          {
            lead: '人體的排尿路線（肝製造、腎過濾！）',
            text: '有毒的氨先送到 <span class="kw-amber">肝臟</span> 變成低毒的 <span class="kw">尿素</span> → 血液帶到 <span class="kw">腎臟</span> 過濾形成尿液 → 經 <span class="kw">輸尿管</span> → 暫存在 <span class="kw">膀胱</span> → 最後從 <span class="kw">尿道</span> 排出！'
          }
        ],
        tip: '大考萬年必考題：「尿素是在哪裡製造的？」答案是「肝臟」不是腎臟！「尿液」才是「腎臟」過濾製造出來的！兩個千萬別搞混！',
        diagramCaption: '圖解：上方比較三種含氮廢物的毒性與代表生物；下方為人體排尿四大器官接力路線。',
        svg: `<svg viewBox="0 0 420 285" class="w-full h-auto" role="img" aria-label="三種含氮廢物比較與人體泌尿系統流程圖">
          <text x="14" y="22" font-size="12.5" font-weight="700" fill="#005235">① 三種含氮廢物：毒性 ＆ 需水量比較</text>
          <!-- Ammonia -->
          <rect x="12" y="34" width="124" height="106" rx="10" fill="#FFF5F5" stroke="#C94A4A" stroke-width="1.6"/>
          <text x="74" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#A62B2B">氨</text>
          <text x="74" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#C94A4A">毒性最強・最耗水</text>
          <text x="74" y="102" text-anchor="middle" font-size="10.5" fill="#4A5550">單細胞、魚類</text>
          <text x="74" y="120" text-anchor="middle" font-size="10.5" fill="#4A5550">兩生類蝌蚪</text>
          <!-- Urea -->
          <rect x="148" y="34" width="124" height="106" rx="10" fill="#FFEDE3" stroke="#D97707" stroke-width="1.6"/>
          <text x="210" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#904D00">尿素</text>
          <text x="210" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#D97707">毒性中・需水中</text>
          <text x="210" y="102" text-anchor="middle" font-size="10.5" fill="#4A5550">哺乳類（人類）</text>
          <text x="210" y="120" text-anchor="middle" font-size="10.5" fill="#4A5550">兩生類成體</text>
          <!-- Uric Acid -->
          <rect x="284" y="34" width="124" height="106" rx="10" fill="#E9F3EA" stroke="#005235" stroke-width="1.6"/>
          <text x="346" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#005235">尿酸</text>
          <text x="346" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B6B4A">毒性最弱・最省水</text>
          <text x="346" y="102" text-anchor="middle" font-size="10.5" fill="#4A5550">陸生昆蟲、鳥類</text>
          <text x="346" y="120" text-anchor="middle" font-size="10.5" fill="#4A5550">爬蟲類</text>

          <!-- Human Urinary Route -->
          <text x="14" y="168" font-size="12.5" font-weight="700" fill="#005235">② 人體排尿路線（先肝轉尿素，再腎做尿液！）</text>
          <rect x="12" y="180" width="396" height="94" rx="10" fill="#FFFDF9" stroke="#E2DFD5"/>
          <rect x="22" y="196" width="68" height="60" rx="8" fill="#FFEDE3" stroke="#D97707"/>
          <text x="56" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#4D2600">肝臟</text>
          <text x="56" y="240" text-anchor="middle" font-size="9.5" fill="#904D00">氨→尿素</text>
          <text x="99" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="108" y="196" width="68" height="60" rx="8" fill="#005235"/>
          <text x="142" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">腎臟</text>
          <text x="142" y="240" text-anchor="middle" font-size="9.5" fill="#E9F3EA">形成尿液</text>
          <text x="185" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="194" y="196" width="60" height="60" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="224" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">輸尿管</text>
          <text x="224" y="240" text-anchor="middle" font-size="9.5" fill="#2A5A3E">運送尿液</text>
          <text x="263" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="272" y="196" width="56" height="60" rx="8" fill="#E9F3EA" stroke="#005235"/>
          <text x="300" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#003823">膀胱</text>
          <text x="300" y="240" text-anchor="middle" font-size="9.5" fill="#2A5A3E">暫存尿液</text>
          <text x="336" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="#005235">→</text>

          <rect x="344" y="196" width="54" height="60" rx="8" fill="#EEF6FB" stroke="#3D85A8"/>
          <text x="371" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B5B7A">尿道</text>
          <text x="371" y="240" text-anchor="middle" font-size="9.5" fill="#3B6982">排出體外</text>
        </svg>`
      }
    ],
    richTables: [
      {
        title: '速查表 1｜三種含氮廢物排出形式比較',
        headers: ['含氮廢物', '毒性強弱', '需要多少水？', '代表生物'],
        rows: [
          ['氨', '最強', '最多（直接排進水中）', '單細胞生物、魚類、兩生類蝌蚪'],
          ['尿素', '中等', '中等（溶成尿液排出）', '哺乳類（含人類）、兩生類成體'],
          ['尿酸', '最弱', '最少（混在糞便排出）', '陸生昆蟲、鳥類、爬蟲類']
        ]
      },
      {
        title: '速查表 2｜人體吸氣 vs. 呼氣胸腔變化速查',
        headers: ['比較項目', '吸氣時', '呼氣時'],
        rows: [
          ['肋骨移動方向', '上舉、往外擴張', '下降、往內回縮'],
          ['橫膈移動方向', '下降變平', '上升拱起'],
          ['胸腔體積與壓力', '體積變大 → 壓力變小', '體積變小 → 壓力變大'],
          ['空氣流動方向', '外界空氣自動流入肺部', '肺部氣體被擠壓排出']
        ]
      }
    ]
  }
];
