/**
 * HVAC エラーコード即引きツール - マスターデータベース
 * 対象メーカー: ダイキン (Daikin), パナソニック (Panasonic), 東芝 (Toshiba Carrier), 三菱 (Mitsubishi Electric / Heavy)
 * 全データは各メーカー公式サービスハンドブック・技術資料に完全準拠
 */

const ERROR_DATABASE = [
  {
    "id": "daikin-a0",
    "code": "A0",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "外部保護装置作動",
    "urgency": "high",
    "description": "室内機制御基板の外部保護入力端子に接続された保護装置（非常停止、外付けサーモ等）が作動、または端子短絡コネクタが抜けています。",
    "possibleCauses": [
      "外部保護機器（排気連動、火報連動、フロート等）の作動",
      "基板コネクタ（T1-T2短絡線等）の抜け・緩み",
      "外来ノイズによるマイコン誤検知"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "外部入力配線・短絡線の確認",
        "detail": "室内基板の外部保護入力端子（短絡線）が確実に挿入・導通しているかテスターで確認。"
      },
      {
        "step": 2,
        "title": "連動機器の作動確認",
        "detail": "換気扇連動スイッチや防災盤連動の接点が開路状態になっていないか確認。"
      }
    ],
    "resetMethod": "外部接点復帰後、リモコンの運転/停止でリセット。",
    "keywords": [
      "A0",
      "外部保護",
      "非常停止",
      "インターロック",
      "短絡線"
    ]
  },
  {
    "id": "daikin-a1",
    "code": "A1",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内機プリント基板異常",
    "urgency": "high",
    "description": "室内機制御基板のマイコン不良、または外来ノイズ等によるプログラム演算エラーを検知して停止しています。",
    "possibleCauses": [
      "室内機プリント基板の不良（マイコン・メモリ異常）",
      "外来ノイズによるマイコン誤動作",
      "基板コネクタの接触不良・抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセット復帰確認",
        "detail": "電源ブレーカーをOFFにし、約3分待機後に再投入して正常復帰するか確認。"
      },
      {
        "step": 2,
        "title": "基板コネクタと配線の点検",
        "detail": "各コネクタ（ファン、サーミスタ、フラップ等）の緩み・挟み込みがないか確認。"
      },
      {
        "step": 3,
        "title": "基板交換",
        "detail": "電源再投入後も直ちにA1が表示される場合は、室内機プリント基板を交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後ON。またはリモコンの運転/停止。",
    "keywords": [
      "基板",
      "マイコン",
      "室内",
      "ノイズ",
      "メモリ"
    ]
  },
  {
    "id": "daikin-a3",
    "code": "A3",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "ドレン水位異常（フロートスイッチ作動）",
    "urgency": "high",
    "description": "室内機ドレンパン内の水位が規定レベルまで上昇し、フロートスイッチが作動したため水漏れ防止で停止しています。",
    "possibleCauses": [
      "ドレンポンプ故障（モータロック・断線・経年劣化）",
      "ドレン配管の詰まり（スライム、埃、汚れ）",
      "ドレン配管の逆勾配、エア噛み、トラップ不良",
      "フロートスイッチの固着・接点不良",
      "室内機基板のポンプ出力リレー不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ドレンパン内水位確認",
        "detail": "点検口からドレンパンを目視確認。満水なら排水系統不良、水がないのに発報ならフロートSW誤検知。"
      },
      {
        "step": 2,
        "title": "フロートスイッチ導通・固着点検",
        "detail": "フロートを手で押し上げてスムーズに動くか確認。テスターで接点開閉を導通チェック。"
      },
      {
        "step": 3,
        "title": "ドレンポンプ単体測定",
        "detail": "コネクタを外し端子間抵抗（通常数百Ω）を測定。通電時に回転しているか確認。"
      },
      {
        "step": 4,
        "title": "ドレン配管バキューム清掃",
        "detail": "吸引ポンプ等でスライムを除去し、試験通水を実施。"
      }
    ],
    "resetMethod": "ドレンパン排水後、電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "ドレン",
      "水位",
      "フロート",
      "水漏れ",
      "排水",
      "スライム",
      "ポンプ",
      "満水"
    ]
  },
  {
    "id": "daikin-a4",
    "code": "A4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内熱交温度異常（凍結保護）",
    "urgency": "medium",
    "description": "冷房運転中に室内熱交換器の温度が著しく低下（0℃以下等）し、凍結防止機能が作動しました。",
    "possibleCauses": [
      "室内エアフィルターの激しい目詰まり（風量不足）",
      "室内ファンモータの回転低下・停止",
      "冷媒ガス不足（蒸発温度低下）",
      "室内熱交サーミスタの外れ・特性不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "エアフィルター清掃",
        "detail": "フィルターに埃が堆積していないか確認・清掃。"
      },
      {
        "step": 2,
        "title": "室内ファンの風量確認",
        "detail": "強運転で十分な風量が出ているか確認。"
      },
      {
        "step": 3,
        "title": "ガス圧力測定",
        "detail": "マニホールドゲージで低圧圧力を測定し、ガス漏れがないか確認。"
      }
    ],
    "resetMethod": "フィルター清掃・氷解凍後、リモコン運転再開。",
    "keywords": [
      "凍結",
      "熱交",
      "風量不足",
      "フィルター目詰まり",
      "ガス欠"
    ]
  },
  {
    "id": "daikin-a5",
    "code": "A5",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内熱交高圧保護 / 冷媒過充填",
    "urgency": "high",
    "description": "暖房運転時に室内熱交換器の温度が異常上昇したため、高圧保護が作動しました。",
    "possibleCauses": [
      "室内吸込口・吹出口の閉塞（ショートサーキット）",
      "室内フィルターの激しい目詰まり",
      "室内熱交サーミスタ不良",
      "冷媒過充填"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室内吹出口の確認",
        "detail": "ルーバー前の障害物やフィルター目詰まりの解消。"
      },
      {
        "step": 2,
        "title": "サーミスタ抵抗測定",
        "detail": "室内熱交サーミスタの抵抗値を測定。"
      }
    ],
    "resetMethod": "冷却後、リモコン再起動。",
    "keywords": [
      "暖房高圧",
      "室内熱交",
      "過充填",
      "ショートサーキット"
    ]
  },
  {
    "id": "daikin-a6",
    "code": "A6",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内ファンモータ異常（ファンロック・過電流）",
    "urgency": "high",
    "description": "室内ファンモータの回転数が検出できない、または過電流・拘束（ロック）を検知して停止しました。",
    "possibleCauses": [
      "ファンモータ不良（軸受固着・モータロック・コイル焼損）",
      "シロッコファン等への異物噛み込み",
      "室内ファン用プリント基板の不良",
      "モータコネクタの接触不良・抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの手回し確認",
        "detail": "電源OFFでシロッコファンを手で回し、引っ掛かりやベアリングの重さがないか確認。"
      },
      {
        "step": 2,
        "title": "コネクタ・配線確認",
        "detail": "基板側コネクタの半抜けやピンの曲がりを確認。"
      },
      {
        "step": 3,
        "title": "モータ巻線抵抗測定",
        "detail": "相間抵抗値が均等であるかテスターで測定。"
      }
    ],
    "resetMethod": "異物除去またはモータ交換後、電源リセット。",
    "keywords": [
      "ファン",
      "モータ",
      "室内ファン",
      "シロッコ",
      "ロック",
      "拘束"
    ]
  },
  {
    "id": "daikin-a7",
    "code": "A7",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "スイングフラップモータ異常（ルーバー不良）",
    "urgency": "low",
    "description": "吹出フラップ（ルーバー）用ステッピングモータの回転やリミットスイッチの動作が検知できません。",
    "possibleCauses": [
      "フラップモータの故障",
      "フラップのカム・リンク部の機械的破損や外れ",
      "モータコネクタの接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ルーバーの目視点検",
        "detail": "手動で無理に動かされていないか、リンク外れがないか確認。"
      },
      {
        "step": 2,
        "title": "モータ巻線抵抗測定",
        "detail": "各コイル間の抵抗値をテスターで測定。"
      }
    ],
    "resetMethod": "部品交換または再接続後、リモコン運転再開。",
    "keywords": [
      "フラップ",
      "ルーバー",
      "スイング",
      "羽",
      "モータ"
    ]
  },
  {
    "id": "daikin-a8",
    "code": "A8",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "電源電圧異常（室内機電源低下）",
    "urgency": "high",
    "description": "室内機への供給電源電圧の著しい低下、または過電圧を検知しました。",
    "possibleCauses": [
      "室内機電源電圧の降下（長距離配線・容量不足）",
      "電源端子台の緩み・接触不良",
      "室内機基板の電圧検出回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源端子電圧測定",
        "detail": "室内機端子台でAC電圧（定格200Vまたは100V±10%以内か）測定。"
      }
    ],
    "resetMethod": "電圧正常化後、電源再投入。",
    "keywords": [
      "室内電源",
      "電圧異常",
      "電圧低下"
    ]
  },
  {
    "id": "daikin-a9",
    "code": "A9",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "電子膨張弁駆動異常（室内機EV）",
    "urgency": "medium",
    "description": "室内機の電子膨張弁コイルの通電異常、パルスモータの断線・ショートを検知しています。",
    "possibleCauses": [
      "電子膨張弁コイルの断線・短絡",
      "コネクタの接触不良・外れ",
      "室内機制御基板の駆動回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コイル抵抗測定",
        "detail": "コネクタを外し各相間抵抗（約40〜150Ω）を測定。"
      },
      {
        "step": 2,
        "title": "通電音の確認",
        "detail": "電源投入初期化時にカチカチという駆動音がするか確認。"
      }
    ],
    "resetMethod": "コイル交換後、電源リセット。",
    "keywords": [
      "電子膨張弁",
      "膨張弁",
      "パルス",
      "室内EV"
    ]
  },
  {
    "id": "daikin-af",
    "code": "AF",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "ドレン水位上昇警告（予兆検知）",
    "urgency": "medium",
    "description": "停止中にドレンパンの水位上昇を検知したか、加湿器付き機で給水オーバーフローを検知しています。",
    "possibleCauses": [
      "停止中のドレン逆流（集合ドレン管からの逆流）",
      "加湿器給水弁のシート漏れ",
      "フロートスイッチの接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ドレンパン目視点検",
        "detail": "配管逆勾配や逆流がないか確認。"
      }
    ],
    "resetMethod": "排水後、電源リセット。",
    "keywords": [
      "ドレン",
      "水位",
      "加湿",
      "逆流",
      "予兆"
    ]
  },
  {
    "id": "daikin-aj",
    "code": "AJ",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "能力設定異常（容量アダプタ不良）",
    "urgency": "high",
    "description": "室内機基板の能力設定アダプタが未装着、または設定データが正しく読み取れません。",
    "possibleCauses": [
      "基板交換時に旧基板から能力設定アダプタを移設し忘れた",
      "能力設定アダプタの接触不良または破損"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "アダプタ装着確認",
        "detail": "基板のCAPA端子にアダプタが正しく挿入されているか確認。"
      }
    ],
    "resetMethod": "アダプタ装着後、電源リセット。",
    "keywords": [
      "能力設定",
      "アダプタ",
      "容量",
      "基板交換"
    ]
  },
  {
    "id": "daikin-c1",
    "code": "C1",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内制御基板-ファン基板間通信異常",
    "urgency": "high",
    "description": "室内機の制御基板とファンインバータ基板間の伝送信号が途絶しました。",
    "possibleCauses": [
      "制御基板とファン基板間の接続ハーネス抜け・接触不良",
      "ファン基板または制御基板の故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "中間ハーネス確認",
        "detail": "基板間をつなぐコネクタの抜け・断線がないか確認。"
      }
    ],
    "resetMethod": "コネクタ再接続または基板交換後、電源リセット。",
    "keywords": [
      "C1",
      "ファン基板",
      "基板間通信",
      "室内基板"
    ]
  },
  {
    "id": "daikin-c4",
    "code": "C4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内液管サーミスタ異常",
    "urgency": "medium",
    "description": "室内熱交換器の液管温度サーミスタの断線または短絡を検知しています。",
    "possibleCauses": [
      "液管サーミスタの断線・ショート",
      "配管ホルダーからの脱落",
      "コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "取付状態確認",
        "detail": "ホルダーに密着挿入されているか確認。"
      },
      {
        "step": 2,
        "title": "抵抗値測定",
        "detail": "20℃時約20kΩ前後かテスターで測定。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "サーミスタ",
      "液管",
      "温度センサ",
      "熱交"
    ]
  },
  {
    "id": "daikin-c5",
    "code": "C5",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内ガス管サーミスタ異常",
    "urgency": "medium",
    "description": "室内熱交換器のガス管温度サーミスタの断線または短絡を検知しています。",
    "possibleCauses": [
      "ガス管サーミスタの断線・ショート",
      "ホルダー脱落",
      "コネクタ不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "温度特性表に従いテスターで抵抗測定。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "サーミスタ",
      "ガス管",
      "温度センサ"
    ]
  },
  {
    "id": "daikin-c6",
    "code": "C6",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内ファンモータ異常 / 回転数検知センサ不良",
    "urgency": "high",
    "description": "室内ファンモータの回転数検出異常、またはファン基板・ファン速度センサー系の故障を検知しました。",
    "possibleCauses": [
      "室内ファンモータ内部センサ不良",
      "ファンハーネス断線・コネクタ抜け",
      "室内制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファン手回し・コネクタ確認",
        "detail": "ファンが軽く回るか、モータ配線コネクタが抜けていないか点検。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "C6",
      "室内ファン",
      "回転センサ",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-c9",
    "code": "C9",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内吸込空気サーミスタ異常",
    "urgency": "medium",
    "description": "室内機の吸込空気温度サーミスタの断線または短絡を検知しています。",
    "possibleCauses": [
      "吸込サーミスタ断線・ショート",
      "コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "室温25℃で約20kΩを示すか測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "吸込",
      "室温",
      "サーミスタ",
      "センサ"
    ]
  },
  {
    "id": "daikin-ca",
    "code": "CA",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "室内吹出空気サーミスタ異常",
    "urgency": "low",
    "description": "室内吹出口付近の温度サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "吹出サーミスタの断線・ショート",
      "コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "テスターで抵抗値測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "吹出",
      "吹出温度",
      "サーミスタ"
    ]
  },
  {
    "id": "daikin-cc",
    "code": "CC",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "湿度センサ異常",
    "urgency": "low",
    "description": "室内機に搭載された湿度センサ回路の異常を検知しました。",
    "possibleCauses": [
      "湿度センサの不良・汚れ",
      "基板コネクタ外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コネクタ確認",
        "detail": "湿度センサ基板の配線確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "湿度",
      "湿度センサ",
      "さらら"
    ]
  },
  {
    "id": "daikin-cj",
    "code": "CJ",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "リモコン",
    "title": "リモコンサーミスタ異常",
    "urgency": "low",
    "description": "リモコン内蔵の室温サーミスタの断線または短絡を検知しています。",
    "possibleCauses": [
      "リモコン内部サーミスタ故障",
      "リモコン基板不具合"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "本体センサ切替",
        "detail": "室内吸込センサ優先設定に変更して応急運転。"
      }
    ],
    "resetMethod": "リモコン交換または設定変更。",
    "keywords": [
      "リモコン",
      "サーミスタ",
      "室温センサ"
    ]
  },
  {
    "id": "daikin-e0",
    "code": "E0",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外保護装置作動（共通保護）",
    "urgency": "high",
    "description": "室外機の主回路保護装置、または複数の保護系統が一括作動して安全停止しました。",
    "possibleCauses": [
      "冷媒回路の詰まり・ガス欠による過熱",
      "室外ファン停止による凝縮圧過昇",
      "室外機基板のヒューズ溶断・保護回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機LED確認・エラー履歴呼出",
        "detail": "リモコンの点検モードでより詳細なサブコード（E3, E4, L5等）が記録されていないか確認。"
      },
      {
        "step": 2,
        "title": "室外基板ヒューズ点検",
        "detail": "基板上のガラスヒューズ（F1U等）が溶断していないかテスター導通確認。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "E0",
      "室外保護",
      "安全装置",
      "ヒューズ",
      "室外機"
    ]
  },
  {
    "id": "daikin-e1",
    "code": "E1",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外機プリント基板異常",
    "urgency": "high",
    "description": "室外機制御基板のマイコン異常、メモリ破損、または内部回路ハード障害で停止しています。",
    "possibleCauses": [
      "室外機プリント基板不良",
      "サージ・落雷による損傷",
      "電源ノイズ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源遮断リセット",
        "detail": "室外電源を5分間遮断し再投入。"
      },
      {
        "step": 2,
        "title": "基板目視確認",
        "detail": "ヒューズ溶断、バリスタ破裂、ヤモリ等の小動物侵入・ショートがないか確認。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→5分後ON。",
    "keywords": [
      "室外基板",
      "マイコン",
      "室外機",
      "ヒューズ",
      "落雷"
    ]
  },
  {
    "id": "daikin-e3",
    "code": "E3",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "高圧圧力異常（高圧圧力開閉器作動）",
    "urgency": "high",
    "description": "冷媒高圧圧力が規定値（約4.0〜4.15MPa）を超え、高圧圧力スイッチ（HPS）が作動して停止しました。",
    "possibleCauses": [
      "室外機熱交換器の目詰まり・ホコリ・汚れ",
      "室外ファンの停止・風量不足・ショートサーキット",
      "閉鎖弁（サービスバルブ）全閉・開け忘れ",
      "冷媒の過充填",
      "高圧圧力スイッチ自体の接点不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "閉鎖弁全開確認",
        "detail": "ガス弁・液弁スピンドルが全開か確認。"
      },
      {
        "step": 2,
        "title": "室外フィン清掃",
        "detail": "背面フィンの目詰まりを高圧水洗浄。"
      },
      {
        "step": 3,
        "title": "ファン回転確認",
        "detail": "運転時に室外ファンが高速回転しているか点検。"
      },
      {
        "step": 4,
        "title": "マニホールド圧力測定",
        "detail": "運転時の高圧圧力上昇推移を確認。"
      }
    ],
    "resetMethod": "高圧低下後、電源リセットまたはリモコンリセット。",
    "keywords": [
      "高圧",
      "圧力スイッチ",
      "HPS",
      "熱交目詰まり",
      "ファン停止",
      "冷媒過充填",
      "閉鎖弁"
    ]
  },
  {
    "id": "daikin-e4",
    "code": "E4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "低圧圧力異常（低圧圧力開閉器作動）",
    "urgency": "high",
    "description": "冷媒低圧圧力が異常低下（約0.05〜0.1MPa以下）し、低圧圧力スイッチ（LPS）が作動して停止しました。",
    "possibleCauses": [
      "冷媒ガス漏れ・ガス不足",
      "サービスバルブの全閉",
      "室内エアフィルターの極端な目詰まり",
      "電子膨張弁の閉塞・ストレーナ詰まり"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "バルブ開度確認",
        "detail": "閉鎖弁が全開か確認。"
      },
      {
        "step": 2,
        "title": "室内フィルター清掃",
        "detail": "室内吸込の詰まり解消。"
      },
      {
        "step": 3,
        "title": "低圧圧力測定",
        "detail": "リークテスターで配管接続部のガス漏れ探査。"
      }
    ],
    "resetMethod": "ガス補修・充填後、電源リセット。",
    "keywords": [
      "低圧",
      "ガス漏れ",
      "冷媒不足",
      "LPS",
      "フィルター目詰まり"
    ]
  },
  {
    "id": "daikin-e5",
    "code": "E5",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "インバータ圧縮機モータロック / 過負荷",
    "urgency": "high",
    "description": "インバータ圧縮機の起動時にモータが回転しない（拘束・ロック）、または極端な過負荷で停止しました。",
    "possibleCauses": [
      "圧縮機の機械的焼き付き・液圧縮ロック",
      "圧縮機モータの絶縁不良・レアショート",
      "インバータ基板（パワートランジスタ）破損",
      "閉鎖弁全閉での再起動"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機メガ測定",
        "detail": "圧縮機端子とアース間の絶縁測定（1MΩ以上）。"
      },
      {
        "step": 2,
        "title": "相間抵抗測定",
        "detail": "U-V, V-W, W-U相間が均等（数Ω）か測定。"
      },
      {
        "step": 3,
        "title": "インバータチェッカー測定",
        "detail": "パワトラ出力相抜けの確認。"
      }
    ],
    "resetMethod": "原因部品交換後、電源リセット。",
    "keywords": [
      "圧縮機",
      "コンプレッサー",
      "モータロック",
      "拘束",
      "インバータ",
      "焼き付き"
    ]
  },
  {
    "id": "daikin-e6",
    "code": "E6",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "STD圧縮機過電流 / 拘束（定速機）",
    "urgency": "high",
    "description": "定速圧縮機の過電流保護装置（CTまたはサーマル）が作動し、モータロックまたは過負荷で停止しました。",
    "possibleCauses": [
      "定速コンプレッサーの焼き付き",
      "起動コンデンサ不良",
      "マグネットスイッチ接点不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "起動コンデンサ容量測定",
        "detail": "コンデンサ容量抜けがないかテスターで測定。"
      },
      {
        "step": 2,
        "title": "圧縮機メガ測定",
        "detail": "絶縁抵抗測定。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "E6",
      "定速コンプ",
      "過電流",
      "コンデンサ"
    ]
  },
  {
    "id": "daikin-e7",
    "code": "E7",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外ファンモータ異常（ファンロック・DCファン故障）",
    "urgency": "high",
    "description": "室外ファンモータの回転が検出できない、または過電流・拘束を検知して停止しました。",
    "possibleCauses": [
      "ファンプロペラへの異物混入（枝、雪、氷）",
      "強風（逆風）によるファン回転干渉",
      "室外ファンモータのベアリング固着・コイル不良",
      "ファン基板不良・ヒューズ断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの手回し確認",
        "detail": "電源OFFで手で軽く回し、滑らかか確認。"
      },
      {
        "step": 2,
        "title": "ファンモータコネクタ点検",
        "detail": "焼けや接触不良がないか確認。"
      },
      {
        "step": 3,
        "title": "基板ヒューズ導通確認",
        "detail": "ファン基板のガラス管ヒューズ点検。"
      }
    ],
    "resetMethod": "異物除去またはファンモータ交換後、電源リセット。",
    "keywords": [
      "室外ファン",
      "プロペラ",
      "モータ",
      "ファンロック",
      "DCファン"
    ]
  },
  {
    "id": "daikin-e8",
    "code": "E8",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "入力過電流保護（一次電流過大）",
    "urgency": "high",
    "description": "室外機の主電源入力電流が規定値を超えたため、過負荷保護で停止しました。",
    "possibleCauses": [
      "電源電圧低下に伴う電流増加",
      "室外熱交汚れによる高負荷",
      "圧縮機部分ショート"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "運転電流測定",
        "detail": "クランプメータで一次側電流測定。"
      }
    ],
    "resetMethod": "電源リセット。",
    "keywords": [
      "入力過電流",
      "一次電流",
      "過負荷"
    ]
  },
  {
    "id": "daikin-e9",
    "code": "E9",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "電子膨張弁駆動異常（室外機EV）",
    "urgency": "medium",
    "description": "室外機の電子膨張弁コイルの断線または短絡を検知しました。",
    "possibleCauses": [
      "膨張弁コイルの断線・ショート",
      "コネクタ抜け",
      "室外基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コイル抵抗測定",
        "detail": "各相間抵抗測定。"
      }
    ],
    "resetMethod": "コイル交換後、電源リセット。",
    "keywords": [
      "電子膨張弁",
      "室外EV",
      "膨張弁コイル"
    ]
  },
  {
    "id": "daikin-f3",
    "code": "F3",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "吐出管温度過昇異常（吐出高温保護）",
    "urgency": "high",
    "description": "圧縮機吐出管の温度が規定値（約115℃〜125℃以上）を超え、圧縮機の焼損防止で停止しました。",
    "possibleCauses": [
      "冷媒ガス不足・ガス漏れ",
      "電子膨張弁の絞りすぎ・開度不良・閉塞",
      "吐出管サーミスタの外れ・特性不良",
      "四方弁シート漏れによるガス短絡"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "吐出サーミスタ取付確認",
        "detail": "配管にしっかり密着固定されているか確認。"
      },
      {
        "step": 2,
        "title": "冷媒圧力測定",
        "detail": "ゲージで測定しガス欠の有無を確認。"
      },
      {
        "step": 3,
        "title": "サーミスタ抵抗測定",
        "detail": "温度特性表と抵抗値の照合。"
      }
    ],
    "resetMethod": "ガス漏れ修理・適正量充填後、電源リセット。",
    "keywords": [
      "吐出温度",
      "ガス漏れ",
      "冷媒不足",
      "過熱",
      "高温保護"
    ]
  },
  {
    "id": "daikin-f4",
    "code": "F4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室内機",
    "title": "液管温度異常（湿り過多・熱交温度異常）",
    "urgency": "medium",
    "description": "熱交換器液管温度が想定範囲を超えて異常低下（湿り運転）または異常上昇したことを検知しました。",
    "possibleCauses": [
      "室内ファン風量不足・フィルター詰まり",
      "電子膨張弁開度不良",
      "液管サーミスタズレ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィルター・液管サーミスタ点検",
        "detail": "室内フィルター汚れ確認と、液管サーミスタの抵抗特性を測定。"
      }
    ],
    "resetMethod": "清掃・修理後、電源リセット。",
    "keywords": [
      "F4",
      "液管温度",
      "湿り",
      "熱交",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-f6",
    "code": "F6",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "冷媒過充填（暖房過負荷）",
    "urgency": "high",
    "description": "暖房運転時に室外熱交サーミスタ温度が上昇し、冷媒過充填と判定して停止しました。",
    "possibleCauses": [
      "冷媒の追加充填過多",
      "電子膨張弁の動作不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "充填量確認",
        "detail": "追加充填量の計算と圧力測定。"
      }
    ],
    "resetMethod": "適正量調整後、電源リセット。",
    "keywords": [
      "過充填",
      "チャージオーバー",
      "F6"
    ]
  },
  {
    "id": "daikin-h0",
    "code": "H0",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外機センサ系一括異常（機内配線接触不良）",
    "urgency": "medium",
    "description": "室外機各種温度・圧力センサへの入力信号系統に異常（断線・電源不良等）を検知しました。",
    "possibleCauses": [
      "室外基板センサコネクタ外れ・断線",
      "室外機制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外基板全コネクタ点検",
        "detail": "サーミスタ・圧力センサのコネクタ抜損やショートを確認。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "H0",
      "センサ系",
      "室外機",
      "配線",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-h1",
    "code": "H1",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "空気温度サーミスタ系異常",
    "urgency": "low",
    "description": "外気温度または室内の空気温度サーミスタ系の断線・短絡を検知しました。",
    "possibleCauses": [
      "空気温度サーミスタ断線・ショート",
      "コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "テスターでサーミスタ単体抵抗を測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "H1",
      "外気温度",
      "空気サーミスタ",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-h2",
    "code": "H2",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "電源センサ系異常",
    "urgency": "high",
    "description": "室外機の電源電圧・電流監視センサ回路の異常を検知しました。",
    "possibleCauses": [
      "室外電源基板・ノイズフィルタ基板の検出回路不良",
      "電源配線不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "元電源電圧・基板確認",
        "detail": "入力電圧測定および室外メイン基板の交換検討。"
      }
    ],
    "resetMethod": "電源リセットまたは基板交換。",
    "keywords": [
      "H2",
      "電源センサ",
      "電圧検知",
      "室外機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-h3",
    "code": "H3",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "高圧圧力スイッチ系異常",
    "urgency": "high",
    "description": "高圧圧力スイッチ（HPS）の接点信号ラインの断線、またはコネクタ外れを検知しました。",
    "possibleCauses": [
      "HPSコネクタ外れ・接触不良",
      "HPS本体の接点溶着・破損"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "スイッチ導通確認",
        "detail": "停止時にHPS接点が導通(0Ω)しているか測定。"
      }
    ],
    "resetMethod": "スイッチ交換後、電源リセット。",
    "keywords": [
      "HPS断線",
      "高圧スイッチ断線",
      "H3"
    ]
  },
  {
    "id": "daikin-h4",
    "code": "H4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "低圧圧力スイッチ系異常",
    "urgency": "high",
    "description": "低圧圧力スイッチ（LPS）の配線断線または本体接点不良を検知しました。",
    "possibleCauses": [
      "LPS配線の断線",
      "LPS本体不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "接点導通確認",
        "detail": "通常圧力下で接点導通があるか確認。"
      }
    ],
    "resetMethod": "スイッチ交換後、電源リセット。",
    "keywords": [
      "LPS断線",
      "低圧スイッチ断線",
      "H4"
    ]
  },
  {
    "id": "daikin-h5",
    "code": "H5",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "圧縮機電動機過負荷センサ系異常",
    "urgency": "medium",
    "description": "圧縮機の過負荷保護サーモ（49C）または過負荷検知センサ系統の断線・故障を検知しました。",
    "possibleCauses": [
      "過負荷サーモスイッチ（OLR）断線・コネクタ抜け",
      "圧縮機ケース過熱"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "OLR導通確認",
        "detail": "圧縮機温度低下時にOLR端子が導通するかテスター確認。"
      }
    ],
    "resetMethod": "冷却後・センサ交換後に電源リセット。",
    "keywords": [
      "H5",
      "過負荷センサ",
      "49C",
      "圧縮機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-h6",
    "code": "H6",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "圧縮機回転位置検出センサ・ロック異常",
    "urgency": "high",
    "description": "圧縮機モータの回転位置検出異常または起動ロック保護が働きました。",
    "possibleCauses": [
      "圧縮機内部メカロック",
      "圧縮機U/V/W動力線断線・接触不良",
      "インバータ基板位置検出回路故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機U/V/W配線・巻線抵抗点検",
        "detail": "端子の緩み確認および相間抵抗・メガ測定を実施。"
      }
    ],
    "resetMethod": "部品修理交換後、電源リセット。",
    "keywords": [
      "H6",
      "位置検出",
      "圧縮機ロック",
      "室外機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-h7",
    "code": "H7",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外ファン位置検出異常",
    "urgency": "high",
    "description": "室外DCファンモータの磁極位置検出信号が正しく取得できません。",
    "possibleCauses": [
      "ファンモータ内蔵ホールIC不良",
      "ファン基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "モータ交換",
        "detail": "室外ファンモータ単体点検・交換。"
      }
    ],
    "resetMethod": "電源リセット。",
    "keywords": [
      "位置検出",
      "室外ファン",
      "H7"
    ]
  },
  {
    "id": "daikin-h8",
    "code": "H8",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "CT系異常（電流検出器回路不良）",
    "urgency": "high",
    "description": "インバータ基板上のCT（変流器）電流検出回路が異常です。",
    "possibleCauses": [
      "室外機インバータ基板のCT検出回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "基板交換",
        "detail": "室外機インバータ基板を交換。"
      }
    ],
    "resetMethod": "電源リセット。",
    "keywords": [
      "CT異常",
      "電流検出",
      "H8"
    ]
  },
  {
    "id": "daikin-h9",
    "code": "H9",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外外気サーミスタ異常",
    "urgency": "medium",
    "description": "室外機外気温度サーミスタの断線または短絡を検知しています。",
    "possibleCauses": [
      "外気サーミスタ断線・ショート",
      "コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "外気温に応じた抵抗値（25℃約20kΩ）を測定。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "外気サーミスタ",
      "外気温",
      "室外機センサ"
    ]
  },
  {
    "id": "daikin-j1",
    "code": "J1",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "圧力センサ系異常（圧力信号断線・短絡）",
    "urgency": "medium",
    "description": "電子式圧力センサからのアナログ信号入力が正常範囲外（断線・ショート）になっています。",
    "possibleCauses": [
      "圧力センサ本体の故障",
      "センサリード線・コネクタ不良",
      "室外基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "センサ出力電圧・コネクタ点検",
        "detail": "基板からのDC5V供給および信号線電圧を測定。"
      }
    ],
    "resetMethod": "圧力センサ交換後、電源リセット。",
    "keywords": [
      "J1",
      "圧力センサ",
      "断線",
      "室外機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-j2",
    "code": "J2",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "電流センサ系異常",
    "urgency": "medium",
    "description": "インバータ基板または室外基板上の電流センサ（CT）回路が異常な出力を示しています。",
    "possibleCauses": [
      "CTセンサ素子不良",
      "室外インバータ基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外インバータ基板点検",
        "detail": "CT内蔵基板のため、電源リセット後再発時はインバータ基板交換。"
      }
    ],
    "resetMethod": "基板交換後、電源リセット。",
    "keywords": [
      "J2",
      "電流センサ",
      "CT",
      "室外機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-j3",
    "code": "J3",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "吐出管サーミスタ異常",
    "urgency": "medium",
    "description": "圧縮機吐出管サーミスタの断線または短絡を検知しています。",
    "possibleCauses": [
      "吐出サーミスタ断線・短絡",
      "配管ホルダーからの脱落"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "断線(∞)または短絡(0Ω)がないか測定。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "吐出サーミスタ",
      "吐出管",
      "センサ異常"
    ]
  },
  {
    "id": "daikin-j4",
    "code": "J4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "低圧相当飽和温度サーミスタ系異常",
    "urgency": "medium",
    "description": "低圧相当飽和温度（または過冷却熱交配管）サーミスタの断線・短絡を検知しました。",
    "possibleCauses": [
      "サーミスタ断線・ショート",
      "コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "テスターで温度に対する抵抗値特性を測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "J4",
      "低圧飽和",
      "サーミスタ",
      "室外機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-j5",
    "code": "J5",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "吸入管サーミスタ異常",
    "urgency": "medium",
    "description": "圧縮機吸入管サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "吸入サーミスタ断線・短絡"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "テスターで抵抗測定。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "吸入サーミスタ",
      "J5"
    ]
  },
  {
    "id": "daikin-j6",
    "code": "J6",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外熱交サーミスタ異常",
    "urgency": "medium",
    "description": "室外熱交換器の温度サーミスタの断線または短絡を検知しています。",
    "possibleCauses": [
      "室外熱交サーミスタ断線・ショート"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "テスターで抵抗測定。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "熱交サーミスタ",
      "室外熱交",
      "センサ"
    ]
  },
  {
    "id": "daikin-j7",
    "code": "J7",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "熱交換器 (熱交2・過冷却) 温度サーミスタ異常",
    "urgency": "medium",
    "description": "室外機熱交換器2（または過冷却液管側）の温度サーミスタに断線・短絡が発生しました。",
    "possibleCauses": [
      "熱交2サーミスタ断線・ショート",
      "コネクタ腐食"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定・外観確認",
        "detail": "サーミスタ抵抗とピン腐食有無を確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "J7",
      "熱交2",
      "過冷却",
      "サーミスタ",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-j8",
    "code": "J8",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "液管温度サーミスタ系異常",
    "urgency": "medium",
    "description": "室外機の液管側温度サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "液管サーミスタ故障",
      "基板コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "コネクタを外してテスター測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "J8",
      "液管",
      "サーミスタ",
      "室外機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-j9",
    "code": "J9",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "ガス管温度サーミスタ系異常",
    "urgency": "medium",
    "description": "室外機のガス側冷媒配管温度サーミスタ（または過冷却ガス管）の断線・短絡を検知しました。",
    "possibleCauses": [
      "ガス管サーミスタ不良",
      "コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "テスターでサーミスタ抵抗を確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "J9",
      "ガス管",
      "サーミスタ",
      "室外機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-ja",
    "code": "JA",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "高圧圧力センサ異常",
    "urgency": "high",
    "description": "室外機高圧圧力センサ（電子センサ）の出力電圧異常を検知しました。",
    "possibleCauses": [
      "高圧センサ断線・不良",
      "コネクタ接触不良",
      "基板入力回路故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "出力DC電圧測定",
        "detail": "センサ信号電圧（DC0.5〜4.5V）を測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "高圧センサ",
      "圧力センサ",
      "JA"
    ]
  },
  {
    "id": "daikin-jc",
    "code": "JC",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "低圧圧力センサ異常",
    "urgency": "high",
    "description": "低圧圧力センサの出力電圧異常を検知しました。",
    "possibleCauses": [
      "低圧センサ断線・故障",
      "基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "センサ電圧測定",
        "detail": "DC出力電圧測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "低圧センサ",
      "JC"
    ]
  },
  {
    "id": "daikin-jf",
    "code": "JF",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "蓄熱ユニット関連温度・センサ系異常",
    "urgency": "medium",
    "description": "氷蓄熱エアコン等の蓄熱槽側温度サーミスタ・水位センサ等の異常を検知しました。",
    "possibleCauses": [
      "蓄熱ユニットサーミスタ断線・ショート",
      "蓄熱ユニット基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "蓄熱ユニット点検",
        "detail": "各センサコネクタ・抵抗を確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "JF",
      "蓄熱",
      "サーミスタ",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-l0",
    "code": "L0",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "インバータ系統不良（一括異常）",
    "urgency": "high",
    "description": "室外機のインバータ回路全体において動作不能・電源系不良等の重度異常を検知しました。",
    "possibleCauses": [
      "インバータプリント基板故障",
      "主回路コンデンサ充電不良・欠相",
      "圧縮機ショート"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源入力・ヒューズ確認",
        "detail": "主電源電圧と基板上の大電流ヒューズ導通を確認。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "L0",
      "インバータ",
      "ヒューズ",
      "室外機",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-l1",
    "code": "L1",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "インバータプリント基板異常",
    "urgency": "high",
    "description": "インバータ基板内部のマイコン不良、または波形生成回路異常です。",
    "possibleCauses": [
      "インバータ基板ハード故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "基板交換",
        "detail": "インバータ基板を交換。"
      }
    ],
    "resetMethod": "基板交換後、電源リセット。",
    "keywords": [
      "インバータ基板",
      "L1"
    ]
  },
  {
    "id": "daikin-l3",
    "code": "L3",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "電装品箱温度上昇（インバータ箱過熱）",
    "urgency": "high",
    "description": "室外機電装品ボックス内部の温度が異常上昇し、基板保護のため停止しました。",
    "possibleCauses": [
      "電装品冷却用ファン停止・風路閉塞",
      "周囲外気温の極端な上昇・直射日光",
      "リアクタ・基板発熱異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷却ファン回転・通風点検",
        "detail": "電装品冷却ファンが作動しているか、通風穴がゴミで塞がれていないか点検。"
      }
    ],
    "resetMethod": "冷却改善後、電源リセット。",
    "keywords": [
      "L3",
      "電装品温度",
      "過熱",
      "冷却ファン",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-l4",
    "code": "L4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "放熱板温度上昇（インバータフィン過熱）",
    "urgency": "high",
    "description": "パワートランジスタ放熱用アルミフィンの温度が規定値（約100℃）を超えたため保護停止しました。",
    "possibleCauses": [
      "放熱フィンのホコリ目詰まり",
      "室外ファン風量不足",
      "高外気温過負荷"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィン清掃",
        "detail": "電装裏の冷却フィン目詰まりを清掃。"
      }
    ],
    "resetMethod": "冷却後、電源リセット。",
    "keywords": [
      "放熱板",
      "フィン過熱",
      "インバータ",
      "ヒートシンク"
    ]
  },
  {
    "id": "daikin-l5",
    "code": "L5",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "インバータ瞬時過電流（圧縮機DC過電流）",
    "urgency": "high",
    "description": "インバータ回路に瞬時的な大電流が流れたことを検知し、パワートランジスタ保護のため緊急停止しました。",
    "possibleCauses": [
      "圧縮機の絶縁破壊・モータコイル相間ショート・地絡",
      "インバータ基板（パワートランジスタ）破損",
      "閉鎖弁全閉での起動"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機メガ測定",
        "detail": "基板配線を外した状態でアース間メガ測定（1MΩ未満なら圧縮機絶縁不良）。"
      },
      {
        "step": 2,
        "title": "パワトラダイオード測定",
        "detail": "P-U,V,W / N-U,V,Wの短絡確認。"
      }
    ],
    "resetMethod": "圧縮機または基板交換後、電源リセット。",
    "keywords": [
      "過電流",
      "瞬時過電流",
      "パワートランジスタ",
      "IGBT",
      "圧縮機ショート",
      "インバータ"
    ]
  },
  {
    "id": "daikin-l6",
    "code": "L6",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "インバータ出力過電流・トランジスタ破損",
    "urgency": "high",
    "description": "インバータ基板から圧縮機への出力ラインに瞬時的な過電流・短絡が発生しました。",
    "possibleCauses": [
      "圧縮機巻線のショート・絶縁破壊",
      "インバータパワートランジスタ（IPM）破損"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機メガ・IPM短絡点検",
        "detail": "圧縮機の絶縁抵抗とU/V/W間抵抗、IPMダイオードチェックを実施。"
      }
    ],
    "resetMethod": "不良部品交換後、電源リセット。",
    "keywords": [
      "L6",
      "過電流",
      "パワトラ",
      "IPM",
      "ショート",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-l8",
    "code": "L8",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "インバータ圧縮機過負荷",
    "urgency": "high",
    "description": "インバータ圧縮機に定格を超える連続的な過電流が流れたため保護停止しました。",
    "possibleCauses": [
      "高圧過昇・過負荷運転",
      "冷媒過充填",
      "圧縮機モータ経年劣化"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "熱交フィン確認",
        "detail": "室外機フィンの目詰まり確認。"
      }
    ],
    "resetMethod": "電源リセット。",
    "keywords": [
      "L8",
      "圧縮機過負荷",
      "連続過電流"
    ]
  },
  {
    "id": "daikin-l9",
    "code": "L9",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "圧縮機起動異常（INV圧縮機ロック）",
    "urgency": "high",
    "description": "インバータ圧縮機の起動時にローターが正常に回転開始せず、起動トルク不足またはメカ拘束を検知して停止しました。",
    "possibleCauses": [
      "圧縮機内部の機械的ロック・焼き付き",
      "インバータ基板のパワーモジュール（IPM）起動出力不良",
      "起動時の差圧大（均圧不良・高低圧差過大）",
      "圧縮機U・V・W相の結線緩み・欠相"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "均圧確認・再起動テスト",
        "detail": "電源OFF後、高低圧が十分に均圧（約5分待機）してから再投入し、起動するか確認。"
      },
      {
        "step": 2,
        "title": "圧縮機U・V・W相間抵抗測定",
        "detail": "配線を外し、3相間の抵抗値が均一かテスターで測定。アンバランスがあれば圧縮機交換。"
      },
      {
        "step": 3,
        "title": "対地メガ測定",
        "detail": "端子とアース間の絶縁抵抗を測定（1MΩ以上）。地絡があれば圧縮機交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→5分後ON。",
    "keywords": [
      "L9",
      "圧縮機ロック",
      "起動異常",
      "起動失敗",
      "インバータ",
      "均圧"
    ]
  },
  {
    "id": "daikin-p1",
    "code": "P1",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "電源電圧不平衡（欠相・相間アンバランス）",
    "urgency": "high",
    "description": "三相電源の相間電圧アンバランス、またはR-S-Tいずれかの欠相を検知して停止しました。",
    "possibleCauses": [
      "主電源ブレーカー欠相",
      "電源端子台のネジ緩み・焼損",
      "受電電圧の不平衡"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "線間電圧測定",
        "detail": "R-S, S-T, T-R各相のAC電圧測定。"
      }
    ],
    "resetMethod": "電源正常化後、電源リセット。",
    "keywords": [
      "電源",
      "欠相",
      "アンバランス",
      "電圧不平衡",
      "三相"
    ]
  },
  {
    "id": "daikin-p2",
    "code": "P2",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "冷媒自動充填（オートチャージ）関連異常・高圧異常",
    "urgency": "medium",
    "description": "冷媒自動充填運転中の高圧・圧力異常、または冷媒判定センサの異常を検知しました。",
    "possibleCauses": [
      "オートチャージ中の充填弁開け忘れ・ボンベ空",
      "サービスバルブ閉止"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ボンベ残圧・バルブ状態確認",
        "detail": "充填ホース・閉鎖弁の開閉状態と圧力を確認。"
      }
    ],
    "resetMethod": "操作修正後、電源リセット。",
    "keywords": [
      "P2",
      "自動充填",
      "オートチャージ",
      "高圧",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-p3",
    "code": "P3",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外電装品温度サーミスタ系異常",
    "urgency": "medium",
    "description": "室外機電装品ボックス内（リアクタ・基板周辺）温度サーミスタの断線・短絡を検知しました。",
    "possibleCauses": [
      "電装品温度サーミスタ断線・ショート",
      "コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サーミスタ抵抗測定",
        "detail": "基板上の該当サーミスタ抵抗値を確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "P3",
      "電装品サーミスタ",
      "温度センサ",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-p4",
    "code": "P4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "放熱フィン温度サーミスタ系異常",
    "urgency": "medium",
    "description": "インバータ基板冷却用放熱フィン（ヒートシンク）の温度センサの断線または短絡を検知しました。",
    "possibleCauses": [
      "放熱フィンサーミスタの断線・ショート",
      "放熱フィンサーミスタの基板コネクタ抜け・接触不良",
      "インバータ基板内部の検出回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コネクタ接続確認",
        "detail": "室外インバータ基板上のフィンサーミスタコネクタ（X21A等）の緩み・外れを確認。"
      },
      {
        "step": 2,
        "title": "サーミスタ抵抗測定",
        "detail": "コネクタを外し、周囲温度での抵抗値特性（25℃で約20kΩ前後）をテスターで測定。"
      }
    ],
    "resetMethod": "センサ交換またはコネクタ再接続後、電源リセット。",
    "keywords": [
      "P4",
      "放熱フィン",
      "ヒートシンク",
      "サーミスタ",
      "インバータ冷却"
    ]
  },
  {
    "id": "daikin-p6",
    "code": "P6",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "インバータ放熱板（フィン）過熱検知センサ異常",
    "urgency": "medium",
    "description": "インバータ基板冷却用放熱板の過昇検知サーミスタまたは出力回路異常を検出しました。",
    "possibleCauses": [
      "放熱板サーミスタ不良",
      "インバータ基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "インバータ基板点検",
        "detail": "コネクタ抜き差し・冷却状態確認。改善なければ基板交換。"
      }
    ],
    "resetMethod": "基板交換後、電源リセット。",
    "keywords": [
      "P6",
      "放熱板",
      "フィンサーミスタ",
      "インバータ",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-pj",
    "code": "PJ",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外機能力設定異常（設定アダプタ不良）",
    "urgency": "high",
    "description": "室外機制御基板の能力設定アダプタが未装着、または基板交換時の設定不一致・型番不整合を検知しました。",
    "possibleCauses": [
      "基板交換時の能力設定アダプタ（ジャンパピン/コネクタ）の付け忘れ",
      "室外機機種設定の不一致",
      "室外機制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "能力設定アダプタ装着確認",
        "detail": "旧基板から移植すべき能力設定アダプタ（小基板やジャンパプラグ）が正しく装着されているか確認。"
      },
      {
        "step": 2,
        "title": "室外機型番と基板適合確認",
        "detail": "室外機銘板型番とサービス基板の対応表を照合。"
      }
    ],
    "resetMethod": "設定アダプタ装着後、電源ブレーカー再投入。",
    "keywords": [
      "PJ",
      "能力設定",
      "アダプタ",
      "基板交換",
      "設定不良"
    ]
  },
  {
    "id": "daikin-u0",
    "code": "U0",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "冷媒不足異常（ガス漏れ検知）",
    "urgency": "high",
    "description": "冷媒ガス不足、または配管詰まりにより熱交換が正常に行われていないと判定して停止しました。",
    "possibleCauses": [
      "配管接続部（フレア等）からの冷媒ガス漏れ",
      "閉鎖弁の開け忘れ",
      "電子膨張弁の詰まり",
      "サーミスタの外れ・誤判定"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "閉鎖弁全開確認",
        "detail": "バルブ全開を確認。"
      },
      {
        "step": 2,
        "title": "冷媒圧力測定",
        "detail": "運転時低圧圧力を測定。"
      },
      {
        "step": 3,
        "title": "リークテスト",
        "detail": "油滲み目視およびリークテスターで漏れ箇所特定。"
      }
    ],
    "resetMethod": "ガス漏れ修理・冷媒規定量充填後、電源リセット。",
    "keywords": [
      "冷媒不足",
      "ガス漏れ",
      "ガス欠",
      "圧力低下",
      "フレア漏れ"
    ]
  },
  {
    "id": "daikin-u1",
    "code": "U1",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "電源逆相・欠相",
    "urgency": "high",
    "description": "三相電源の相回転が逆相（逆回転防止）であるか、1相が通電していません。",
    "possibleCauses": [
      "一次側電源の相順間違い（逆相配線）",
      "端子ネジの接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "相順確認",
        "detail": "検相器で正相を確認し、逆相なら2線を入れ替え。"
      }
    ],
    "resetMethod": "配線入替後、電源投入。",
    "keywords": [
      "逆相",
      "欠相",
      "三相電源",
      "U1"
    ]
  },
  {
    "id": "daikin-u2",
    "code": "U2",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "電源電圧異常 / 不足電圧",
    "urgency": "high",
    "description": "供給電源電圧の低下、瞬時停電、直流中間電圧の低下を検知しました。",
    "possibleCauses": [
      "電源電圧降下",
      "瞬時停電",
      "インバータ基板平滑コンデンサ不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "運転時電圧確認",
        "detail": "コンプレッサー起動時の電圧ドロップ測定。"
      }
    ],
    "resetMethod": "電源安定後、リセット。",
    "keywords": [
      "電圧低下",
      "不足電圧",
      "瞬低",
      "停電"
    ]
  },
  {
    "id": "daikin-u3",
    "code": "U3",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "システム",
    "title": "試運転（点検運転）未完了・アース未接続異常",
    "urgency": "low",
    "description": "据付・修理後の初期試運転（自動配管・配線チェック）がまだ完了していない状態です（機種により漏電・アース未接続警告）。",
    "possibleCauses": [
      "試運転モードを実行せず通常運転を指示した",
      "試運転途中で電源遮断した"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "試運転の実行",
        "detail": "リモコンまたは室外基板の試運転ボタンで点検運転を最後まで完了させる。"
      }
    ],
    "resetMethod": "試運転完了により自動消灯。",
    "keywords": [
      "U3",
      "試運転",
      "アース",
      "初期設定",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-u4",
    "code": "U4",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "通信・その他",
    "title": "室内機-室外機間伝送異常（シリアル通信エラー）",
    "urgency": "high",
    "description": "室内機と室外機を結ぶ内外連絡線の通信信号が途絶したか、ノイズによる障害が発生しています。",
    "possibleCauses": [
      "渡り線の断線・端子（1-2-3番）の誤配線・入れ違い",
      "室内機または室外機どちらかの電源ブレーカー遮断",
      "基板の通信回路（フォトカプラ等）不良",
      "外来ノイズ重畳"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "内外電源投入確認",
        "detail": "両方のブレーカーが確実にONになっているか確認。"
      },
      {
        "step": 2,
        "title": "端子台配線確認",
        "detail": "1-2-3番の番号と電線色が一致しているか確認。"
      },
      {
        "step": 3,
        "title": "DC通信電圧測定",
        "detail": "端子2-3番間のDC通信電圧（約DC20〜30Vで変動）を測定。"
      }
    ],
    "resetMethod": "配線修正後、電源リセット。",
    "keywords": [
      "U4",
      "通信エラー",
      "伝送異常",
      "渡り線",
      "内外連絡線",
      "端子台"
    ]
  },
  {
    "id": "daikin-u5",
    "code": "U5",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "リモコン",
    "title": "リモコン-室内機間伝送異常",
    "urgency": "high",
    "description": "液晶リモコンと室内機基板間の通信信号が受信できません。",
    "possibleCauses": [
      "リモコン線の断線・端子ネジ外れ",
      "主・従リモコン設定の重複",
      "基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコン端子電圧確認",
        "detail": "室内機リモコン端子間のDC電圧（約16V）測定。"
      },
      {
        "step": 2,
        "title": "配線導通確認",
        "detail": "リモコン線の断線チェック。"
      }
    ],
    "resetMethod": "配線修復後、自動復帰。",
    "keywords": [
      "リモコン通信",
      "リモコン線",
      "U5"
    ]
  },
  {
    "id": "daikin-u7",
    "code": "U7",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "室外機",
    "title": "室外ユニット間伝送異常（マルチ連結異常）",
    "urgency": "high",
    "description": "複数台の室外機を連結するビル用マルチ等で、親室外機〜子室外機間の伝送線が途絶えました。",
    "possibleCauses": [
      "室外機間渡り通信線（Q1・Q2）の断線・接続ミス",
      "子室外機の電源ブレーカーOFF",
      "親機・子機設定スイッチ不整合"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外間連絡線と電源確認",
        "detail": "全ての室外機が通電しているか、Q1-Q2線の緩みや極性・断線がないか点検。"
      }
    ],
    "resetMethod": "配線・電源復旧後、電源リセット。",
    "keywords": [
      "U7",
      "室外間伝送",
      "Q1Q2",
      "ビルマルチ",
      "連結",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-u8",
    "code": "U8",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "リモコン",
    "title": "主・従リモコン間伝送異常（2リモコン設定ミス）",
    "urgency": "medium",
    "description": "1台の室内機にリモコンを2台接続する際、親（主）と子（従）の切替設定が重複、または間の伝送線不良が起きています。",
    "possibleCauses": [
      "2台とも主リモコン設定（または従リモコン設定）になっている",
      "リモコン間の渡り配線断線・接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "主従スイッチ・配線確認",
        "detail": "2台目のリモコン内部SS1スイッチ（主/従切替）を『従（S）』に切り替える。"
      }
    ],
    "resetMethod": "設定修正後、電源リセット。",
    "keywords": [
      "U8",
      "2リモコン",
      "主従設定",
      "リモコン通信",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-u9",
    "code": "U9",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "システム",
    "title": "他系統伝送異常（別系統エラー連動）",
    "urgency": "medium",
    "description": "集中管理や渡り配線で接続されている別の冷媒系統側に、エラー（U4など）または誤配線が存在します。",
    "possibleCauses": [
      "他冷媒系統の室外機電源OFF・基板故障",
      "異系統との冷媒配管/伝送線のクロス接続"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "他系統ユニット確認",
        "detail": "集中管理上の別系統側で異常停止している室外機・室内機がないか確認。"
      }
    ],
    "resetMethod": "他系統復旧後、リセット。",
    "keywords": [
      "U9",
      "他系統",
      "クロス配線",
      "伝送異常",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-ua",
    "code": "UA",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "通信・その他",
    "title": "機種・台数組み合わせ異常（システム設定不整合）",
    "urgency": "high",
    "description": "室内機と室外機の機種シリーズ不一致、接続台数超過、基板設定違いを検知しています。",
    "possibleCauses": [
      "許容台数超過",
      "冷媒種別不一致",
      "ディップスイッチ設定ミス"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "型番・台数確認",
        "detail": "適合仕様書と突き合わせ。"
      }
    ],
    "resetMethod": "設定修正後、電源リセット。",
    "keywords": [
      "組み合わせ",
      "型番不一致",
      "台数オーバー",
      "UA"
    ]
  },
  {
    "id": "daikin-uc",
    "code": "UC",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "リモコン",
    "title": "集中管理アドレス重複設定異常",
    "urgency": "medium",
    "description": "集中コントローラ（スケジュールタイマー等）に接続された室内機同士の集中アドレス番号が重複しています。",
    "possibleCauses": [
      "集中管理アドレス設定時に他号機と同じ番号を設定した"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "集中アドレス再設定",
        "detail": "リモコン現地設定モード（モード22等）で各室内機の集中アドレス番号を重複なく割り当て直す。"
      }
    ],
    "resetMethod": "アドレス重複解消後、電源リセット。",
    "keywords": [
      "UC",
      "集中アドレス",
      "重複",
      "集中管理",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-ue",
    "code": "UE",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "通信・その他",
    "title": "室内機-集中管理機器間伝送異常",
    "urgency": "medium",
    "description": "集中コントローラ（DIII-NET F1/F2ライン）と室内ユニット間の通信が途絶えています。",
    "possibleCauses": [
      "DIII-NET集中管理配線（F1・F2）の断線・外れ",
      "集中管理用電源ブレーカーOFF",
      "集中コントローラ故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "F1・F2ライン導通・電源点検",
        "detail": "集中コントローラと室内/室外のF1・F2端子台接続、電圧（DC16V前後）を確認。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "UE",
      "集中管理",
      "DIII-NET",
      "F1F2",
      "伝送異常",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-uf",
    "code": "UF",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "通信・その他",
    "title": "試運転未実施 / 冷媒配管・配線系統不一致",
    "urgency": "medium",
    "description": "自動チェック試運転が未完了、または配管と通信線の系統が交差しています。",
    "possibleCauses": [
      "試運転未実施",
      "配線系統のテレコ（入れ違い）"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "試運転ボタン長押し実行",
        "detail": "室外機基板でチェック試運転を実行。"
      }
    ],
    "resetMethod": "自動チェック試運転完了で復帰。",
    "keywords": [
      "試運転",
      "系統不一致",
      "配線交差",
      "UF"
    ]
  },
  {
    "id": "daikin-uh",
    "code": "UH",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "システム",
    "title": "システム異常（自動アドレス/配管配線不一致）",
    "urgency": "high",
    "description": "システム全体の配線・配管系統の整合性が取れない、またはインバータ・冷媒系統が一致しない状態です。",
    "possibleCauses": [
      "内外連絡線と冷媒配管の系統違い（クロス接続）",
      "未定義の拡張機器・基板設定不整合"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "配管と連絡線の系統照合",
        "detail": "系統ごとの冷媒配管接続とF1/F2渡り配線のルートが完全一致しているか確認。"
      }
    ],
    "resetMethod": "配線是正後、電源再投入。",
    "keywords": [
      "UH",
      "システム異常",
      "配管配線不一致",
      "クロス配線",
      "ダイキン"
    ]
  },
  {
    "id": "daikin-uj",
    "code": "UJ",
    "maker": "daikin",
    "makerName": "ダイキン",
    "unit": "通信・その他",
    "title": "補助機器（オプション機器）伝送異常",
    "urgency": "low",
    "description": "ロスナイ（全熱交換器）やアダプタ等の現地オプション機器との連動伝送に異常が発生しました。",
    "possibleCauses": [
      "オプション基板・アダプタ用ハーネス外れ",
      "連動機器側の電源断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "連動機器・オプション配線確認",
        "detail": "室内基板に接続されているオプション伝送アダプタと電源を確認。"
      }
    ],
    "resetMethod": "オプション電源/配線修復後、リセット。",
    "keywords": [
      "UJ",
      "オプション",
      "補助機器",
      "伝送異常",
      "ダイキン"
    ]
  },
  {
    "id": "pana-e01",
    "code": "E01",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "リモコン",
    "title": "リモコン-室内機通信異常（室内機受信不良・業務用）",
    "urgency": "high",
    "description": "業務用パッケージエアコンにおいて、室内機がリモコンからの通信信号を受信できません。",
    "possibleCauses": [
      "リモコン配線の断線・緩み",
      "リモコン故障",
      "室内基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "端子電圧測定",
        "detail": "リモコン端子間DC電圧（約12〜16V）測定。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "E01",
      "リモコン通信",
      "業務用",
      "パッケージ"
    ]
  },
  {
    "id": "pana-e02",
    "code": "E02",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室内外通信異常（シリアル信号途絶）",
    "urgency": "high",
    "description": "室内機と室外機間の連絡線通信（シリアル信号）が正常に受信できず途絶えました。",
    "possibleCauses": [
      "内外連絡配線（1-2-3番線）の誤配線・端子ネジ緩み・断線",
      "室外機電源ブレーカーの遮断・電源ヒューズ溶断",
      "室外機制御基板の通信回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機通電確認",
        "detail": "室外機に電源が来ているか（LED点灯しているか）確認。"
      },
      {
        "step": 2,
        "title": "連絡配線電圧測定",
        "detail": "端子台2番-3番間のシリアル通信電圧（DC数十Vが小刻みに変動するか）をテスター測定。"
      }
    ],
    "resetMethod": "配線修正後、電源ブレーカー再投入。",
    "keywords": [
      "E02",
      "室内外通信",
      "連絡線",
      "シリアル通信",
      "渡り線"
    ]
  },
  {
    "id": "pana-e03",
    "code": "E03",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内機がリモコン・集中制御からの受信不良",
    "urgency": "high",
    "description": "室内ユニットがワイヤードリモコン、または集中管理コントローラからの通信信号を受信できません。",
    "possibleCauses": [
      "リモコン配線（R1・R2）の断線・端子緩み・外れ",
      "リモコン本体の故障",
      "室内プリント基板通信回路の不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコン線・電圧測定",
        "detail": "室内機およびリモコン端子台のR1-R2間の接続とDC電圧（約DC12V〜16V程度）を測定。"
      }
    ],
    "resetMethod": "配線修復後、電源ブレーカー再投入。",
    "keywords": [
      "E03",
      "E3",
      "リモコン",
      "通信",
      "集中制御",
      "受信不良",
      "室内機"
    ]
  },
  {
    "id": "pana-e04",
    "code": "E04",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "通信・その他",
    "title": "室内機-室外機間通信異常（室内側受信不良・業務用）",
    "urgency": "high",
    "description": "業務用パッケージエアコンにおいて、室内機が室外機からのシリアル信号を受信できません。",
    "possibleCauses": [
      "室内外通信線の断線・誤配線",
      "室外機ブレーカー遮断",
      "室外基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機電源確認",
        "detail": "室外機のLED点灯確認。"
      }
    ],
    "resetMethod": "電源リセット。",
    "keywords": [
      "E04",
      "内外通信",
      "室内受信",
      "業務用"
    ]
  },
  {
    "id": "pana-e05",
    "code": "E05",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室内ユニットが室外側への送信不良",
    "urgency": "high",
    "description": "室内機から室外機へ向けての通信伝送信号が送出できない、または衝突しています。",
    "possibleCauses": [
      "内外連絡渡り線（U1・U2等）の断線・短絡・端子外れ",
      "通信線の別系統誤接続",
      "室内制御基板または室外制御基板の通信IC破損"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "内外通信線の導通・電圧点検",
        "detail": "渡り線端子台（U1-U2等）の緩み・アース接触・シリアル信号電圧を確認。"
      }
    ],
    "resetMethod": "配線修正後、全ブレーカーOFF→1分後ON。",
    "keywords": [
      "E05",
      "E5",
      "室内外通信",
      "送信不良",
      "渡り線",
      "連絡線",
      "システム"
    ]
  },
  {
    "id": "pana-e06",
    "code": "E06",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室外ユニットが室内側からの受信不良",
    "urgency": "high",
    "description": "室外機側が室内機からの伝送応答信号を受信できない状態です。",
    "possibleCauses": [
      "特定室内機のブレーカーが落ちている（電源未投入）",
      "内外連絡線（U1・U2等）の断線・接触不良",
      "室外または室内基板の通信回路故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "全台の電源ブレーカー確認",
        "detail": "同じ冷媒系統にある全ての室内機ブレーカーがONになっているか確認。"
      },
      {
        "step": 2,
        "title": "渡り線の断線確認",
        "detail": "マルチ系統の場合は、どの室内機から通信が途切れているか送り配線を確認。"
      }
    ],
    "resetMethod": "ブレーカーON・配線修理後、電源リセット。",
    "keywords": [
      "E06",
      "E6",
      "受信不良",
      "室内外通信",
      "渡り線",
      "電源断",
      "システム"
    ]
  },
  {
    "id": "pana-e07",
    "code": "E07",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室外ユニットが室内側への送信不良",
    "urgency": "high",
    "description": "室外ユニット側から室内ユニット側へ通信信号を正しく送り出せていません。",
    "possibleCauses": [
      "内外連絡線（渡り線）の短絡・接地・断線",
      "室外制御基板の通信駆動回路故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "通信線電圧測定",
        "detail": "室外端子台の通信線電圧と対地ショート有無を点検。"
      }
    ],
    "resetMethod": "配線修復または室外基板交換後、電源リセット。",
    "keywords": [
      "E07",
      "E7",
      "送信不良",
      "室外機通信",
      "渡り線",
      "システム"
    ]
  },
  {
    "id": "pana-e08",
    "code": "E08",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室内ユニットアドレス設定重複",
    "urgency": "medium",
    "description": "同一系統内または集中管理ライン上で、室内機の号機アドレスが2台以上に重複設定されています。",
    "possibleCauses": [
      "ディップスイッチ/ロータリースイッチやリモコン設定でのアドレス重複",
      "自動アドレス時の増設・配線変更"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "アドレス設定の確認・再設定",
        "detail": "各室内機の設定アドレスを確認し、重複しない番号へ修正するか自動アドレス再実行。"
      }
    ],
    "resetMethod": "アドレス修正後、電源ブレーカー再投入。",
    "keywords": [
      "E08",
      "E8",
      "アドレス重複",
      "号機重複",
      "設定ミス",
      "システム"
    ]
  },
  {
    "id": "pana-e09",
    "code": "E09",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "親リモコン複数台設定エラー",
    "urgency": "medium",
    "description": "1台の室内機（または1グループ）に対して2リモコン制御を行う際、両方が「親リモコン」に設定されています。",
    "possibleCauses": [
      "2リモコン設置時、片方を「従（子）リモコン」に切り替えていない"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "親・従設定の切替",
        "detail": "2台あるリモコンのうち1台をディップスイッチまたはメンテナンス設定で「従（Sub）」に変更。"
      }
    ],
    "resetMethod": "設定変更後、電源リセット。",
    "keywords": [
      "E09",
      "E9",
      "親リモコン",
      "2リモコン",
      "親従重複",
      "室内機"
    ]
  },
  {
    "id": "pana-e10",
    "code": "E10",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内DC送風機ドライバ通信異常",
    "urgency": "high",
    "description": "室内機のメイン制御基板と、DCファンモータ駆動ドライバ（または内蔵基板）間の通信が途絶えました。",
    "possibleCauses": [
      "ファンモータ・ドライバハーネスのコネクタ抜け",
      "室内ファンモータ故障・ドライバ基板故障",
      "室内メイン基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンモータ用コネクタ点検",
        "detail": "信号線・電源線の緩みおよびファンが軽く回るか点検。"
      }
    ],
    "resetMethod": "部品交換・コネクタ接続後、電源リセット。",
    "keywords": [
      "E10",
      "ファン",
      "DC送風機",
      "通信異常",
      "ドライバ",
      "室内機"
    ]
  },
  {
    "id": "pana-e12",
    "code": "E12",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "自動アドレス開始禁止（設定中・真空引き中）",
    "urgency": "low",
    "description": "自動アドレス設定処理が進行中、または真空引きモード動作中に重複指令を出しました。",
    "possibleCauses": [
      "自動アドレス未完了状態での運転操作",
      "室外基板の自動アドレススイッチ・メンテナンススイッチの戻し忘れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "完了待機・スイッチ確認",
        "detail": "数分間待機しても消えない場合は室外基板ディップスイッチ位置を点検。"
      }
    ],
    "resetMethod": "自動アドレス完了後に自動復帰、または電源リセット。",
    "keywords": [
      "E12",
      "自動アドレス",
      "真空引き",
      "システム"
    ]
  },
  {
    "id": "pana-e15",
    "code": "E15",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "自動アドレス警報（認識台数・容量不足）",
    "urgency": "high",
    "description": "自動アドレス実行時、室外機が認識した室内機台数（または総能力）が設定値・規定範囲より不足しています。",
    "possibleCauses": [
      "一部の室内機電源がOFFになっている",
      "室内機間の渡り通信線の外れ・接続忘れ",
      "室外機側の接続台数設定ミス"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "全室内機の通電・通信線点検",
        "detail": "全台に電源が入っているか、連絡線の送り配線が末端まで接続されているか確認。"
      }
    ],
    "resetMethod": "通電・配線修正後、自動アドレス再実行。",
    "keywords": [
      "E15",
      "自動アドレス",
      "台数不足",
      "容量不足",
      "渡り線",
      "システム"
    ]
  },
  {
    "id": "pana-e16",
    "code": "E16",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "自動アドレス警報（認識台数・容量過多）",
    "urgency": "high",
    "description": "自動アドレス実行時、認識された室内機の台数または接続総容量が許容範囲を超過しています。",
    "possibleCauses": [
      "別系統の室内機渡り線が誤って混線接続されている",
      "室内ユニットの接続能力オーバー"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷媒系統と連絡線の照合",
        "detail": "別系統の室外機ラインと渡り線がつながっていないか確認。"
      }
    ],
    "resetMethod": "配線分離後、電源リセットし自動アドレス再実行。",
    "keywords": [
      "E16",
      "自動アドレス",
      "台数過多",
      "誤配線",
      "混線",
      "システム"
    ]
  },
  {
    "id": "pana-e17",
    "code": "E17",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "親機から子機室内ユニットへの送信不良",
    "urgency": "medium",
    "description": "同時ツイン・トリプル等のグループ制御時、親機となる室内機から子機室内機へグループ通信が送れません。",
    "possibleCauses": [
      "グループ制御用リモコン渡り線の断線・外れ",
      "子機室内機の電源未投入"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "グループ配線の点検",
        "detail": "親機-子機間のリモコン配線接続および全機電源ONを確認。"
      }
    ],
    "resetMethod": "電源確認・配線修復後、再投入。",
    "keywords": [
      "E17",
      "グループ制御",
      "ツイン",
      "通信",
      "子機",
      "室内機"
    ]
  },
  {
    "id": "pana-e18",
    "code": "E18",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "親機・子機間グループ定期通信不良",
    "urgency": "medium",
    "description": "グループ制御中の親機と子機の間で定期的な応答通信が途絶えました。",
    "possibleCauses": [
      "子機室内機のブレーカー遮断・電源断",
      "グループ連絡線の接触不良・ノイズ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "子機電源・連絡線確認",
        "detail": "停止している子機室内機がないか、リモコン線に緩みがないか確認。"
      }
    ],
    "resetMethod": "子機電源投入・配線確認後、リセット。",
    "keywords": [
      "E18",
      "グループ通信",
      "親機子機",
      "通信エラー",
      "室内機"
    ]
  },
  {
    "id": "pana-e20",
    "code": "E20",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室外機単独通電警報（室内ユニット無接続）",
    "urgency": "high",
    "description": "電源投入後一定時間経過しても室内ユニットが1台も認識されません（または店舗用三線/四線未確定）。",
    "possibleCauses": [
      "室内機すべてのブレーカーがOFFのまま",
      "室外機〜親機間の連絡線が丸ごと未接続・断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室内機電源と連絡線の確認",
        "detail": "室内機側へ電気が来ているか、室外端子台から連絡線が正しく出ているか点検。"
      }
    ],
    "resetMethod": "電源投入・配線接続後、ブレーカー再投入。",
    "keywords": [
      "E20",
      "室内無接続",
      "単独通電",
      "連絡線",
      "システム"
    ]
  },
  {
    "id": "pana-e24",
    "code": "E24",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "中継コントロールユニット受信不良",
    "urgency": "high",
    "description": "マルチシステム等の中継ユニット（サブ室外機等）がメイン室外機からの通信を受信できません。",
    "possibleCauses": [
      "室外機間渡り線の断線・接続不良",
      "メイン室外機の電源OFF・基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機間連絡線点検",
        "detail": "親室外機と子室外機間の渡り線接続と電圧を確認。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "E24",
      "中継ユニット",
      "室外間通信",
      "マルチ",
      "室外機"
    ]
  },
  {
    "id": "pana-e25",
    "code": "E25",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外ユニットアドレス設定不良",
    "urgency": "medium",
    "description": "複数台連結（マルチ）システムにおいて、室外機アドレスの設定が重複または範囲外になっています。",
    "possibleCauses": [
      "室外基板のユニットアドレス設定スイッチ（ロータリー/ディップSW）の設定ミス"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外アドレス設定見直し",
        "detail": "親室外機(1号機)と子室外機(2号機〜)のアドレス設定スイッチを正しく設定。"
      }
    ],
    "resetMethod": "設定修正後、電源リセット。",
    "keywords": [
      "E25",
      "室外アドレス",
      "マルチ",
      "スイッチ設定",
      "室外機"
    ]
  },
  {
    "id": "pana-e26",
    "code": "E26",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外ユニット接続台数不一致",
    "urgency": "medium",
    "description": "連結室外機の親機に設定された連結台数と、実際に通信できる子室外機の台数が一致しません。",
    "possibleCauses": [
      "子室外機のブレーカーがOFFになっている",
      "室外機間通信線の抜け・断線",
      "連結台数設定スイッチの誤り"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "全室外機の電源・連結設定確認",
        "detail": "連結する全ての室外機が通電しているか、親機の連結台数設定を確認。"
      }
    ],
    "resetMethod": "電源投入・設定修正後、リセット。",
    "keywords": [
      "E26",
      "台数不一致",
      "室外マルチ",
      "連結",
      "室外機"
    ]
  },
  {
    "id": "pana-e29",
    "code": "E29",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外機が中継コントロールユニットからの受信不良",
    "urgency": "high",
    "description": "親室外ユニットが中継（従）室外ユニットからの応答信号を受信できません。",
    "possibleCauses": [
      "室外ユニット間の通信配線異常",
      "従室外ユニットの電源断または基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "従室外機の状態確認",
        "detail": "従室外機側の電源および基板LED点灯状態を確認。"
      }
    ],
    "resetMethod": "修復後、全室外機電源リセット。",
    "keywords": [
      "E29",
      "中継ユニット",
      "室外間通信",
      "室外機"
    ]
  },
  {
    "id": "pana-e31",
    "code": "E31",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外ユニット内マイコン間通信異常",
    "urgency": "high",
    "description": "室外機のメイン制御基板マイコンと、インバータ(INV)駆動基板マイコン間の内部通信が途絶えました。",
    "possibleCauses": [
      "室外機内の基板間連絡ハーネス（内部通信ケーブル）抜け・断線",
      "ノイズによるマイコンハングアップ",
      "インバータ基板または室外コントロール基板の故障（ヒューズ溶断含む）"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "内部ハーネス・ヒューズ点検",
        "detail": "ブレーカー遮断後、室外電装箱内の制御〜INV基板間ハーネス抜けと、INV基板ヒューズ溶断を確認。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後ON。改善しなければ基板交換。",
    "keywords": [
      "E31",
      "基板間通信",
      "マイコン通信",
      "インバータ",
      "ヒューズ",
      "室外機"
    ]
  },
  {
    "id": "pana-f01",
    "code": "F01",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内熱交入口温度センサ (E1) 異常",
    "urgency": "medium",
    "description": "室内機熱交換器の入口側温度サーミスタ（E1）の断線または短絡を検知しました。",
    "possibleCauses": [
      "E1温度サーミスタ素子の断線・ショート",
      "室内制御基板コネクタの抜け・接触不良",
      "センサリード線の挟み込み・腐食"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コネクタ接続確認",
        "detail": "室内基板上の熱交入口サーミスタコネクタの緩みやピン抜けを確認。"
      },
      {
        "step": 2,
        "title": "サーミスタ抵抗測定",
        "detail": "コネクタを外し、周囲温度での抵抗値（常温25℃で約5kΩ〜15kΩ前後、機種仕様表参照）をテスターで測定。無限大(∞)や0Ωなら交換。"
      }
    ],
    "resetMethod": "センサ交換・配線修正後、電源ブレーカーリセット。",
    "keywords": [
      "F01",
      "F1",
      "熱交入口",
      "E1センサ",
      "サーミスタ",
      "温度センサ",
      "室内機"
    ]
  },
  {
    "id": "pana-f02",
    "code": "F02",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内熱交中間温度センサ (E2) 異常",
    "urgency": "medium",
    "description": "室内機熱交換器の中間部（ガス二相部）温度サーミスタ（E2）の断線・短絡、または凍結保護検知回路の異常を検知しました。",
    "possibleCauses": [
      "E2サーミスタ（室内熱交中間センサ）の断線・ショート",
      "室内プリント基板のサーミスタコネクタ接触不良・抜け",
      "ドレン水や結露によるセンサリード線の絶縁劣化・腐食",
      "室内制御基板側の検知回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "センサ取付・配線目視点検",
        "detail": "室内熱交換器ホルダーからE2サーミスタが抜けていないか、配線にドレン水浸入や噛み込み・ネズミ齧り等がないか確認。"
      },
      {
        "step": 2,
        "title": "サーミスタ抵抗値測定",
        "detail": "室内基板からコネクタを外しテスターで抵抗値を測定（常温25℃で約5kΩ〜10kΩ程度、温度変化で抵抗が変わるか確認）。オープン(OL)や短絡(0Ω)ならセンサ交換。"
      },
      {
        "step": 3,
        "title": "室内制御基板の点検",
        "detail": "サーミスタ単体の抵抗値が正常にもかかわらずF02が出る場合は、室内プリント基板不良のため基板交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→1分以上待機後ON。センサまたは基板交換後にリセット。",
    "keywords": [
      "F02",
      "F2",
      "熱交中間",
      "E2センサ",
      "サーミスタ",
      "温度センサ",
      "凍結",
      "室内機"
    ]
  },
  {
    "id": "pana-f03",
    "code": "F03",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内熱交出口温度センサ (E3) 異常",
    "urgency": "medium",
    "description": "室内機熱交換器の出口（ガス管側）温度サーミスタ（E3）の断線または短絡を検知しました。",
    "possibleCauses": [
      "E3温度サーミスタの断線・ショート",
      "基板コネクタの緩み・接触不良",
      "室内機制御基板の異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サーミスタ抵抗測定",
        "detail": "コネクタを外し、テスターで断線・短絡がないか測定。"
      },
      {
        "step": 2,
        "title": "配管ホルダー装着確認",
        "detail": "センサが熱交ガス出口管に確実に挿入されているか点検。"
      }
    ],
    "resetMethod": "センサ交換後、電源ブレーカーリセット。",
    "keywords": [
      "F03",
      "F3",
      "熱交出口",
      "E3センサ",
      "サーミスタ",
      "室内機"
    ]
  },
  {
    "id": "pana-f04",
    "code": "F04",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機1 吐出温度センサ (TD1) 異常",
    "urgency": "high",
    "description": "室外機No.1圧縮機の吐出配管温度サーミスタ（TD1）の断線または短絡を検知しました。",
    "possibleCauses": [
      "吐出温度サーミスタ（TD1）の熱劣化による断線・ショート",
      "室外基板コネクタの接触不良・抜け",
      "吐出管への密着不良・外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "吐出サーミスタ単体測定",
        "detail": "コネクタを外し、常温（20〜25℃）で約50kΩ〜60kΩ前後の抵抗を示すか測定。"
      },
      {
        "step": 2,
        "title": "配線の焼損・被覆溶け確認",
        "detail": "高温になる吐出配管に触れて被覆が溶けショートしていないか点検。"
      }
    ],
    "resetMethod": "センサ交換後、電源ブレーカーリセット。",
    "keywords": [
      "F04",
      "F4",
      "吐出温度",
      "TD1",
      "サーミスタ",
      "圧縮機",
      "室外機"
    ]
  },
  {
    "id": "pana-f05",
    "code": "F05",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機2 吐出温度センサ (TD2) 異常",
    "urgency": "high",
    "description": "ツイン/マルチ室外機のNo.2圧縮機吐出管温度サーミスタ（TD2）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TD2サーミスタ断線・ショート",
      "室外制御基板コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "TD2サーミスタ抵抗測定",
        "detail": "テスターで抵抗特性および配線のショート有無を確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F05",
      "F5",
      "吐出温度",
      "TD2",
      "サーミスタ",
      "マルチ",
      "室外機"
    ]
  },
  {
    "id": "pana-f06",
    "code": "F06",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外熱交温度センサ1 (C1・液管側) 異常",
    "urgency": "medium",
    "description": "室外機熱交換器の温度サーミスタ（C1：液管入口または下部）の断線・短絡を検知しました。",
    "possibleCauses": [
      "室外熱交サーミスタ（C1）の断線・ショート",
      "結露・雨水によるコネクタピン腐食",
      "室外制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "C1サーミスタ抵抗・コネクタ確認",
        "detail": "室外基板のC1コネクタを外し、腐食有無の確認と抵抗値測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F06",
      "F6",
      "室外熱交",
      "C1",
      "サーミスタ",
      "室外機"
    ]
  },
  {
    "id": "pana-f07",
    "code": "F07",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外熱交温度センサ2 (C2・ガス側/中間) 異常",
    "urgency": "medium",
    "description": "室外機熱交換器の第2温度サーミスタ（C2）の断線または短絡を検知しました。",
    "possibleCauses": [
      "C2サーミスタの断線・ショート",
      "コネクタの接触不良・断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "C2サーミスタ抵抗測定",
        "detail": "テスターで抵抗値を測定し、正常値から逸脱していれば交換。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F07",
      "F7",
      "室外熱交",
      "C2",
      "サーミスタ",
      "室外機"
    ]
  },
  {
    "id": "pana-f08",
    "code": "F08",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外外気温度センサ (TO) 異常",
    "urgency": "low",
    "description": "室外機背面・空気吸込部に設置された外気温度サーミスタ（TO）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TOサーミスタの断線・ショート",
      "直射日光や雨水によるリード線劣化・接続不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "外気サーミスタ抵抗確認",
        "detail": "外気温に応じた抵抗値をテスター測定し、異常ならセンサ交換。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F08",
      "F8",
      "外気温度",
      "TO",
      "サーミスタ",
      "室外機"
    ]
  },
  {
    "id": "pana-f09",
    "code": "F09",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "スクロール圧縮機保護サーモ動作 / 高温保護",
    "urgency": "high",
    "description": "スクロール圧縮機上部の保護サーモスタット（温度過昇検知）またはケース温度異常により保護停止しました。",
    "possibleCauses": [
      "冷媒ガス不足（過熱運転による圧縮機高温化）",
      "室外機ショートサーキット・放熱不良",
      "圧縮機保護サーモ（プロテクタ）自体の故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷媒ガス量・圧力確認",
        "detail": "冷却後に再運転し、低圧低下・吐出温度高などのガス欠症状がないか確認。"
      },
      {
        "step": 2,
        "title": "保護サーモ導通点検",
        "detail": "圧縮機常温時に保護サーモ接点が閉路（0Ω導通）に戻っているかテスター確認。"
      }
    ],
    "resetMethod": "圧縮機温度低下後、電源リセット。",
    "keywords": [
      "F09",
      "F9",
      "スクロール",
      "保護サーモ",
      "圧縮機過熱",
      "室外機"
    ]
  },
  {
    "id": "pana-f10",
    "code": "F10",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内吸込空気温度センサ (TA) 異常",
    "urgency": "medium",
    "description": "室内ユニットの吸込口に設置された室温サーミスタ（TA）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TAサーミスタの断線・ショート",
      "フィルタ清掃時などのセンサ線引っ掛け・コネクタ抜け",
      "室内制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "吸込センサ・コネクタ点検",
        "detail": "電装箱内の吸込サーミスタコネクタ抜けや断線がないか目視・抵抗測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F10",
      "吸込温度",
      "TA",
      "室温センサ",
      "サーミスタ",
      "室内機"
    ]
  },
  {
    "id": "pana-f11",
    "code": "F11",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "冷暖切替（四方弁）異常",
    "urgency": "high",
    "description": "暖房時に室内熱交温度が上がらない、または冷房時に冷えない等、四方弁の切替不良を検知しました。",
    "possibleCauses": [
      "四方弁コイル断線・焼損",
      "四方弁スプール固着・シート漏れ",
      "冷媒ガス不足"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コイル抵抗測定",
        "detail": "四方弁コイル抵抗（約1k〜2kΩ）測定。"
      },
      {
        "step": 2,
        "title": "動作音確認",
        "detail": "切替時にカチャッという切替音がするか確認。"
      }
    ],
    "resetMethod": "四方弁修復後、電源リセット。",
    "keywords": [
      "四方弁",
      "冷暖切替",
      "暖房にならない",
      "冷房にならない",
      "F11"
    ]
  },
  {
    "id": "pana-f12",
    "code": "F12",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機吸入温度センサ (TS/SCT) 異常",
    "urgency": "medium",
    "description": "室外機の圧縮機吸入配管またはアキュムレータ周辺温度センサ（TS/SCT）の断線・短絡を検知しました。",
    "possibleCauses": [
      "吸入温度サーミスタの断線・ショート",
      "コネクタ抜け・ピン腐食"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サーミスタ抵抗値測定",
        "detail": "室外基板コネクタを外しテスターで抵抗確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F12",
      "吸入温度",
      "TS",
      "SCT",
      "サクション",
      "サーミスタ",
      "室外機"
    ]
  },
  {
    "id": "pana-f16",
    "code": "F16",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "高圧・低圧圧力センサ異常 / 過負荷異常",
    "urgency": "high",
    "description": "室外機冷媒回路の電子式圧力センサ（高圧/低圧）の出力電圧異常（断線・ショート）を検知しました。",
    "possibleCauses": [
      "高圧または低圧圧力センサの故障",
      "圧力センサ用3線ハーネスの断線・接触不良",
      "室外制御基板（DC5V供給回路）不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "センサ出力電圧・コネクタ確認",
        "detail": "基板への3線コネクタ接続確認と、DC5V電源電圧および出力信号電圧(0.5〜4.5V相当)を測定。"
      }
    ],
    "resetMethod": "圧力センサまたは基板交換後、電源リセット。",
    "keywords": [
      "F16",
      "圧力センサ",
      "高圧センサ",
      "低圧センサ",
      "室外機"
    ]
  },
  {
    "id": "pana-f20",
    "code": "F20",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "吸込温度 / リモコン内蔵サーミスタ異常",
    "urgency": "medium",
    "description": "室内機の吸込温度、またはリモコンサーミスタ切替設定時におけるリモコン温度センサ異常を検知しました。",
    "possibleCauses": [
      "リモコン内蔵サーミスタ故障",
      "本体吸込センサ設定との切替ミス",
      "リモコンケーブルノイズ・接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコンサーミスタ設定確認",
        "detail": "リモコン詳細設定で本体側センサに戻して正常動作するか切り分け。"
      }
    ],
    "resetMethod": "リモコン交換または設定変更後、電源リセット。",
    "keywords": [
      "F20",
      "リモコンサーミスタ",
      "吸込温度",
      "室内機"
    ]
  },
  {
    "id": "pana-f29",
    "code": "F29",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内制御基板 EEPROM（不揮発性メモリ）異常",
    "urgency": "high",
    "description": "室内プリント基板上の設定メモリ（EEPROM）のデータ読み書き異常・メモリ破損を検知しました。",
    "possibleCauses": [
      "室内プリント基板のEEPROMメモリチップ不良",
      "サージ・落雷・瞬停ノイズによるデータ破損",
      "基板交換時のEEPROM差し込み不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセット再起動",
        "detail": "ブレーカーOFF後3分待機し再投入。一時的ノイズなら復帰する場合あり。"
      },
      {
        "step": 2,
        "title": "EEPROMピン・基板点検",
        "detail": "ソケット式EEPROMの場合は挿し直し、直付け基板で再発する場合は室内制御基板交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後ON。再発時は室内基板交換。",
    "keywords": [
      "F29",
      "EEPROM",
      "メモリ異常",
      "室内基板",
      "設定メモリ",
      "室内機"
    ]
  },
  {
    "id": "pana-f31",
    "code": "F31",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外EEPROM異常 / 冷媒サイクル保護停止",
    "urgency": "high",
    "description": "室外機不揮発性メモリ（EEPROM）異常、または冷媒圧力保護（高圧・低圧・ガス漏れ等）の重大サイクル異常を検知しました。",
    "possibleCauses": [
      "室外制御基板のEEPROMメモリ不良",
      "冷媒ガス漏れ・サイクル詰まりによる圧力保護",
      "室外能力設定データ不整合"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセット・圧力確認",
        "detail": "ブレーカーリセット後の再発確認、およびマニホールドゲージでのガス圧点検。"
      },
      {
        "step": 2,
        "title": "室外基板点検",
        "detail": "直ちにF31が再発する場合は室外制御基板の交換。"
      }
    ],
    "resetMethod": "原因解消・基板交換後、電源リセット。",
    "keywords": [
      "F31",
      "EEPROM",
      "室外基板",
      "冷媒サイクル",
      "ガス漏れ",
      "室外機"
    ]
  },
  {
    "id": "pana-f90",
    "code": "F90",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "PFC保護（力率改善回路・過電流）",
    "urgency": "high",
    "description": "電源入力側のPFC（力率改善）回路に過電流が流れたことを検知して停止しました。",
    "possibleCauses": [
      "室外機インバータ基板のPFC回路故障",
      "入力電源電圧の異常低下",
      "リアクトル短絡"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源電圧測定",
        "detail": "定格電圧が供給されているか確認。"
      }
    ],
    "resetMethod": "基板交換または電源正常化後、電源リセット。",
    "keywords": [
      "PFC",
      "力率改善",
      "過電流",
      "F90"
    ]
  },
  {
    "id": "pana-f91",
    "code": "F91",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "冷凍サイクル異常（冷媒漏れ・ガス不足）",
    "urgency": "high",
    "description": "温度サーミスタと電流値の相関から冷媒循環量が極端に少ないと判定して保護停止しました。",
    "possibleCauses": [
      "フレア部等の冷媒漏れ",
      "閉鎖弁の開け忘れ",
      "膨張弁詰まり"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷媒圧力測定",
        "detail": "ゲージで低圧測定。"
      },
      {
        "step": 2,
        "title": "リークテスト",
        "detail": "発泡液等で漏れ箇所特定。"
      }
    ],
    "resetMethod": "ガス補修・規定量充填後、電源リセット。",
    "keywords": [
      "冷凍サイクル",
      "ガス漏れ",
      "冷媒不足",
      "ガス欠",
      "F91"
    ]
  },
  {
    "id": "pana-f93",
    "code": "F93",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機回転位置検出異常（モータ断線）",
    "urgency": "high",
    "description": "圧縮機の回転磁極位置が正常にフィードバックされず、脱調停止しました。",
    "possibleCauses": [
      "圧縮機コイルの断線・相間バランス異常",
      "インバータ基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "巻線抵抗測定",
        "detail": "圧縮機相間抵抗（U-V, V-W, W-U）を測定。"
      }
    ],
    "resetMethod": "圧縮機または基板交換後、リセット。",
    "keywords": [
      "位置検出",
      "脱調",
      "回転異常",
      "F93"
    ]
  },
  {
    "id": "pana-f94",
    "code": "F94",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機圧力異常保護（過負荷高圧保護）",
    "urgency": "high",
    "description": "運転中の吐出・凝縮圧力が過度に上昇したため保護制御停止しました。",
    "possibleCauses": [
      "室外機熱交換器フィンの詰まり・通風遮蔽",
      "冷媒ガスの過充填",
      "室内機フィルタの極度な目詰まり（暖房時）"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機放熱・フィルタ清掃",
        "detail": "吸込吹出障害物の除去、アルミフィン・フィルタの汚れ確認。"
      }
    ],
    "resetMethod": "清掃・放熱改善後、電源リセット。",
    "keywords": [
      "F94",
      "高圧保護",
      "過負荷",
      "放熱不良",
      "室外機"
    ]
  },
  {
    "id": "pana-f95",
    "code": "F95",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "冷房高圧過昇保護（室外熱交過熱）",
    "urgency": "high",
    "description": "冷房運転時に室外熱交温度が異常上昇（約65℃以上）したため、圧縮機を保護停止しました。",
    "possibleCauses": [
      "室外フィン目詰まり",
      "室外ファン停止・風量不足",
      "ショートサーキット"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィン水洗い清掃",
        "detail": "背面フィンの泥・埃を除去。"
      },
      {
        "step": 2,
        "title": "ファン回転確認",
        "detail": "ファンが高速回転するか点検。"
      }
    ],
    "resetMethod": "冷却・清掃後、電源リセット。",
    "keywords": [
      "高圧過昇",
      "熱交過熱",
      "冷房高圧",
      "室外フィン汚れ",
      "F95"
    ]
  },
  {
    "id": "pana-f96",
    "code": "F96",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外パワートランジスタ (IPM) 温度過昇保護",
    "urgency": "high",
    "description": "室外機インバータ基板上のパワートランジスタ（IPM/HIC）の放熱フィン温度が許容値を超過して停止しました。",
    "possibleCauses": [
      "室外ファン停止・風量低下による基板冷却不足",
      "室外機周辺の高温環境・直射日光・ショートサーキット",
      "放熱グリス乾燥・室外インバータ基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外ファン・風路点検",
        "detail": "ファンが正常回転しているか、基板冷却用ダクトにゴミ詰まりがないか点検。"
      },
      {
        "step": 2,
        "title": "放熱環境改善",
        "detail": "直射日光や排熱こもりを解消後、再起動テスト。"
      }
    ],
    "resetMethod": "冷却待機後、電源リセット。",
    "keywords": [
      "F96",
      "IPM",
      "パワトラ",
      "ヒートシンク",
      "放熱",
      "温度過昇",
      "室外機"
    ]
  },
  {
    "id": "pana-f97",
    "code": "F97",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機過熱保護（吐出温度過昇）",
    "urgency": "high",
    "description": "圧縮機トップ温度または吐出ガス温度が規定値（約115℃以上）を超過したため保護停止しました。",
    "possibleCauses": [
      "冷媒ガス不足",
      "電子膨張弁開度不良",
      "吐出サーミスタ不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "低圧圧力確認",
        "detail": "ガス欠による過熱がないか測定。"
      }
    ],
    "resetMethod": "ガス補充後、電源リセット。",
    "keywords": [
      "圧縮機過熱",
      "吐出過昇",
      "F97"
    ]
  },
  {
    "id": "pana-f98",
    "code": "F98",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "全電流保護異常（運転過電流停止）",
    "urgency": "high",
    "description": "エアコン全体の運転電流（入力CT電流）が連続して規定電流値を超えたため過電流保護停止しました。",
    "possibleCauses": [
      "室外機アルミフィンの極度な目詰まり・ショートサーキット",
      "冷媒過充填（チャージ過多）による凝縮圧過昇",
      "室外ファンモータの回転数低下",
      "電源電圧の著しい低下"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機放熱環境・アルミフィン点検",
        "detail": "フィンに枯葉や埃が詰まっていないか確認し、高圧洗浄清掃。"
      },
      {
        "step": 2,
        "title": "運転電流測定",
        "detail": "クランプメーターで運転電流を測定し、銘板定格電流と比較。"
      }
    ],
    "resetMethod": "放熱改善後、電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "F98",
      "全電流保護",
      "過電流",
      "過負荷",
      "放熱不良",
      "凝縮過昇"
    ]
  },
  {
    "id": "pana-f99",
    "code": "F99",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "直流ピーク電流保護（インバータ瞬時過電流）",
    "urgency": "high",
    "description": "インバータIPMトランジスタに瞬時的な大電流が流れたことを検知して停止しました。",
    "possibleCauses": [
      "室外IPMパワトラ破損",
      "圧縮機モータ絶縁不良・ショート",
      "閉鎖弁全閉起動"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機メガ測定",
        "detail": "圧縮機端子とアース間のメガ測定（1MΩ以上）。"
      },
      {
        "step": 2,
        "title": "IPM素子チェック",
        "detail": "パワトラ短絡確認。"
      }
    ],
    "resetMethod": "圧縮機または基板交換後、電源リセット。",
    "keywords": [
      "ピーク電流",
      "瞬時過電流",
      "パワトラ",
      "F99"
    ]
  },
  {
    "id": "pana-h01",
    "code": "H01",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機1 過電流保護 (電流値異常)",
    "urgency": "high",
    "description": "No.1圧縮機の運転電流が規定上限値を超過し、過電流保護が動作して停止しました。",
    "possibleCauses": [
      "圧縮機過負荷（高圧過昇・ファン不良・冷媒過充填）",
      "圧縮機ロック・コイル劣化",
      "電源電圧の低下・インバータ基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "運転電流・電圧測定",
        "detail": "クランプメータで電流値、テスターで電源電圧を確認。"
      },
      {
        "step": 2,
        "title": "圧縮機巻線・メガ点検",
        "detail": "電源遮断後、圧縮機の絶縁抵抗・相間抵抗を測定。"
      }
    ],
    "resetMethod": "原因解消後、電源リセット。",
    "keywords": [
      "H01",
      "H1",
      "過電流",
      "圧縮機1",
      "電流異常",
      "室外機"
    ]
  },
  {
    "id": "pana-h02",
    "code": "H02",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機2 過電流保護 / ロック検知",
    "urgency": "high",
    "description": "No.2圧縮機の過電流、またはロック・過負荷を検知して停止しました。",
    "possibleCauses": [
      "2号機圧縮機のメカロック・焼き付き",
      "インバータまたはマグネットスイッチ不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "2号機圧縮機の単体確認",
        "detail": "2号機側の相間抵抗・メガ抵抗を測定。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "H02",
      "H2",
      "過電流",
      "圧縮機2",
      "ロック",
      "室外機"
    ]
  },
  {
    "id": "pana-h03",
    "code": "H03",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機電流検出回路 (CT) 異常",
    "urgency": "medium",
    "description": "圧縮機が停止しているにもかかわらず電流値を検出するなど、CT（カレントトランス）電流検出回路に異常が発生しました。",
    "possibleCauses": [
      "室外制御基板の電流検出CT回路・アンプ不良",
      "CTコネクタ外れ・断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "CT配線・基板点検",
        "detail": "CT配線の断線確認。基板内蔵タイプの場合は室外制御/INV基板交換。"
      }
    ],
    "resetMethod": "基板交換後、電源リセット。",
    "keywords": [
      "H03",
      "H3",
      "電流検出",
      "CT",
      "カレントトランス",
      "室外機"
    ]
  },
  {
    "id": "pana-h05",
    "code": "H05",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機1 吐出温度センサ外れ・保護サーモ抜け",
    "urgency": "medium",
    "description": "圧縮機運転中に吐出温度が規定時間経過しても上昇しないことから、サーミスタの管体外れ・抜けと判断しました。",
    "possibleCauses": [
      "吐出温度センサ（TD1）がホルダーから外れて宙吊りになっている",
      "圧縮機が実際には回っていない（電磁接触器不良等）",
      "冷媒全抜けにより圧縮機が仕事をしていない"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "吐出管センサ装着確認",
        "detail": "吐出温度サーミスタが銅管にクリップ等で密着固定されているか目視確認。"
      },
      {
        "step": 2,
        "title": "冷媒圧力の点検",
        "detail": "圧縮機作動時に吐出温度・圧力が上がっているか確認。"
      }
    ],
    "resetMethod": "センサ固定後、電源リセット。",
    "keywords": [
      "H05",
      "H5",
      "センサ抜け",
      "吐出サーミスタ",
      "配管外れ",
      "室外機"
    ]
  },
  {
    "id": "pana-h06",
    "code": "H06",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "低圧スイッチ作動 (低圧異常保護)",
    "urgency": "high",
    "description": "冷媒回路の低圧圧力が設定下限値を下回ったため、低圧圧力スイッチ（63L）が作動して保護停止しました。",
    "possibleCauses": [
      "冷媒ガス漏れ・ガス欠",
      "サービスバルブ（閉鎖弁）の閉め忘れ",
      "冷媒配管の閉塞・電子膨張弁全閉固着",
      "低圧スイッチの接点故障・断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サービスバルブ・ガス圧確認",
        "detail": "閉鎖弁が全開か確認し、マニホールドゲージで低圧・静止圧力を測定。"
      },
      {
        "step": 2,
        "title": "低圧スイッチ導通確認",
        "detail": "十分な圧力があるのにH06が出る場合、低圧スイッチ本体の導通（常閉接点）を点検。"
      }
    ],
    "resetMethod": "ガス漏れ修理・バルブ開栓後、電源リセット。",
    "keywords": [
      "H06",
      "H6",
      "低圧異常",
      "低圧スイッチ",
      "ガス漏れ",
      "ガス欠",
      "室外機"
    ]
  },
  {
    "id": "pana-h11",
    "code": "H11",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "通信・その他",
    "title": "室内機-室外機間通信異常（ルーム・PAC共通）",
    "urgency": "high",
    "description": "室内機と室外機間のシリアル通信が途絶またはエラー状態です。",
    "possibleCauses": [
      "渡り線の誤配線・断線・接触不良",
      "内外片側の電源OFF",
      "通信回路故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源確認",
        "detail": "内外双方に通電しているか確認。"
      },
      {
        "step": 2,
        "title": "端子台配線確認",
        "detail": "1-2-3番の芯線接続確認。"
      },
      {
        "step": 3,
        "title": "通信電圧測定",
        "detail": "2-3番間の変動DC電圧測定。"
      }
    ],
    "resetMethod": "配線修正後、電源リセット。",
    "keywords": [
      "H11",
      "通信異常",
      "シリアル",
      "渡り線"
    ]
  },
  {
    "id": "pana-h12",
    "code": "H12",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室内外接続総合能力（容量）不一致",
    "urgency": "high",
    "description": "マルチシステムにおいて接続された室内機群の合計能力ランクが、室外機の定格許容範囲（例：50%〜130%）を外れています。",
    "possibleCauses": [
      "別系統の室内機を接続している・室内機台数の過不足",
      "室内機または室外機の能力設定SW誤り"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "接続能力合計と台数チェック",
        "detail": "マルチ接続されている全室内機の容量合計と室外機許容範囲を照合。"
      }
    ],
    "resetMethod": "設定・接続修正後、電源リセット。",
    "keywords": [
      "H12",
      "総合能力",
      "容量不一致",
      "マルチ",
      "システム"
    ]
  },
  {
    "id": "pana-h14",
    "code": "H14",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内吸込温度センサ異常",
    "urgency": "medium",
    "description": "室内吸込サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "吸込サーミスタ断線・ショート",
      "コネクタ外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "25℃で約10kΩ〜20kΩか確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "吸込センサ",
      "室温",
      "H14"
    ]
  },
  {
    "id": "pana-h15",
    "code": "H15",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機吐出サーミスタ異常",
    "urgency": "medium",
    "description": "室外機圧縮機の吐出管に取り付けられた温度サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "吐出サーミスタの断線・ショート",
      "室外基板のコネクタ抜け・ピン腐食",
      "サーミスタの管体外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サーミスタ抵抗値測定",
        "detail": "コネクタを外し、吐出管温度に応じた抵抗値（常温20℃で約50kΩ〜100kΩ）を測定。"
      },
      {
        "step": 2,
        "title": "管体固定スプリング確認",
        "detail": "サーミスタが銅管にしっかり密着・固定されているか確認。"
      }
    ],
    "resetMethod": "センサ交換または再接続後、電源リセット。",
    "keywords": [
      "H15",
      "吐出サーミスタ",
      "吐出センサ",
      "室外機",
      "温度センサ"
    ]
  },
  {
    "id": "pana-h16",
    "code": "H16",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外CT断線・電流検出異常",
    "urgency": "high",
    "description": "室外機の運転電流を検出するCT（変流器）の断線または検出値異常を検知しました。",
    "possibleCauses": [
      "CTコイル断線",
      "室外基板の電流検出回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "CT導通確認",
        "detail": "基板側コネクタでCTの抵抗値測定。"
      }
    ],
    "resetMethod": "基板交換後、電源リセット。",
    "keywords": [
      "CT断線",
      "電流検出",
      "H16"
    ]
  },
  {
    "id": "pana-h19",
    "code": "H19",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内ファンモータロック異常",
    "urgency": "high",
    "description": "室内ファンモータの回転が拘束されているか、回転信号が検出できません。",
    "possibleCauses": [
      "ファンへの異物挟み込み",
      "モータベアリング焼き付き",
      "室内基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの手回し点検",
        "detail": "手でシロッコファンが軽く回るか点検。"
      }
    ],
    "resetMethod": "モータ交換後、電源リセット。",
    "keywords": [
      "室内ファン",
      "ファンロック",
      "モータ拘束",
      "H19"
    ]
  },
  {
    "id": "pana-h21",
    "code": "H21",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "ドレン水位異常（フロートスイッチ作動）",
    "urgency": "high",
    "description": "室内機ドレンパンの水位が上昇し、フロートスイッチが作動して水漏れ防止のため停止しました。",
    "possibleCauses": [
      "ドレンポンプ故障・揚程不足",
      "ドレン配管のスライム・異物詰まり",
      "フロートスイッチの浮子固着・接点不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ドレンパン満水確認",
        "detail": "点検口を開け、ドレンパン内に水が溜まっているか目視確認し、溜まっている場合は吸引排水。"
      },
      {
        "step": 2,
        "title": "ドレンポンプ導通・作動音点検",
        "detail": "ポンプにAC100Vまたは200Vが給電されて回転音がするかテスター確認。"
      }
    ],
    "resetMethod": "排水清掃後、電源リセット。",
    "keywords": [
      "H21",
      "ドレン",
      "水位異常",
      "水漏れ",
      "フロート",
      "排水詰まり"
    ]
  },
  {
    "id": "pana-h23",
    "code": "H23",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内熱交温度センサ異常",
    "urgency": "medium",
    "description": "室内熱交換器サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "熱交サーミスタ断線・ショート",
      "コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サーミスタ抵抗測定",
        "detail": "テスターで抵抗値測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "室内熱交",
      "サーミスタ",
      "H23"
    ]
  },
  {
    "id": "pana-h24",
    "code": "H24",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内熱交温度センサ2 異常",
    "urgency": "medium",
    "description": "室内機熱交換器のサブサーミスタ（第2熱交センサ）の断線または短絡を検知しました。",
    "possibleCauses": [
      "熱交温度センサ2の断線・ショート",
      "室内基板コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サーミスタ抵抗測定",
        "detail": "基板からコネクタを外して抵抗値を測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "H24",
      "室内熱交",
      "サーミスタ",
      "温度センサ",
      "室内機"
    ]
  },
  {
    "id": "pana-h26",
    "code": "H26",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "ナノイー（イオン発生ユニット）異常",
    "urgency": "low",
    "description": "空気清浄・除菌用のイオン発生装置（ナノイー発生ユニット）の放電異常または断線を検知しました。",
    "possibleCauses": [
      "ナノイー発生ユニットへのホコリ蓄積・汚れ",
      "発生ユニットのコネクタ抜け・故障",
      "発生ユニット寿命"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ユニットコネクタ・清掃点検",
        "detail": "放電電極周辺のホコリ除去とコネクタ接続確認。改善なければユニット交換。"
      }
    ],
    "resetMethod": "ユニット清掃・交換後、電源リセット。",
    "keywords": [
      "H26",
      "ナノイー",
      "イオン",
      "空気清浄",
      "室内機"
    ]
  },
  {
    "id": "pana-h27",
    "code": "H27",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "外気温サーミスタ異常",
    "urgency": "low",
    "description": "室外機背面に配置された外気温度サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "外気温サーミスタ素子の断線・ショート",
      "室外基板コネクタの接触不良・リード線断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "センサコネクタを抜き、外気温に応じた抵抗値（25℃で約5kΩ）を示すかテスターで確認。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "H27",
      "外気温サーミスタ",
      "外気温センサ",
      "外気温度"
    ]
  },
  {
    "id": "pana-h28",
    "code": "H28",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外熱交サーミスタ異常",
    "urgency": "medium",
    "description": "室外機熱交換器パイプ温度サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "室外熱交サーミスタ断線・ショート",
      "コネクタ接触不良・腐食"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "コネクタを外し、温度特性（25℃で約5kΩ〜20kΩ）を測定。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "H28",
      "室外熱交",
      "パイプサーミスタ",
      "熱交温度"
    ]
  },
  {
    "id": "pana-h30",
    "code": "H30",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外クランクケースヒータ/第3温度センサ異常",
    "urgency": "medium",
    "description": "室外機圧縮機周辺またはサブ温度センサ（センサ3系）の断線・短絡を検知しました。",
    "possibleCauses": [
      "温度サーミスタ断線・ショート",
      "コネクタの接触不良・腐食"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "該当サーミスタの抵抗測定",
        "detail": "配線図を確認し該当温度センサの抵抗を測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "H30",
      "クランクケース",
      "サーミスタ",
      "室外機"
    ]
  },
  {
    "id": "pana-h31",
    "code": "H31",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "HIC基板異常 / DC電圧異常トリップ",
    "urgency": "high",
    "description": "インバータ主回路のハイブリッドIC（HICパワーモジュール）保護動作、または直流母線電圧（DC280V系）が立ち上がりません。",
    "possibleCauses": [
      "HICインバータ基板のパワートランジスタ破損",
      "整流ダイオードブリッジ・リアクタ回路の断線",
      "圧縮機の絶縁不良・ロック"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "DC母線電圧・ヒューズ確認",
        "detail": "室外基板の直流平滑コンデンサ電圧および電源側ヒューズを点検。"
      },
      {
        "step": 2,
        "title": "圧縮機メガ測定",
        "detail": "圧縮機端子とアース間の絶縁抵抗（1MΩ以上）を測定。"
      }
    ],
    "resetMethod": "インバータ基板または圧縮機交換後、電源リセット。",
    "keywords": [
      "H31",
      "HIC",
      "DC電圧",
      "インバータ",
      "パワトラ",
      "室外機"
    ]
  },
  {
    "id": "pana-h33",
    "code": "H33",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室内外電源電圧・機種仕様違い異常",
    "urgency": "high",
    "description": "室内機と室外機で対応電源仕様（100V/200V等）や機種シリーズの組み合わせが不整合です。",
    "possibleCauses": [
      "100V室内機と200V室外機などの誤組み合わせ",
      "内外接続線3番線の電圧通信異常・落雷サージによる基板誤認識"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "型番・定格電圧照合",
        "detail": "室内機と室外機の銘板型番・電源仕様が適合機種か確認。"
      }
    ],
    "resetMethod": "適正機種への組合せ修正、または基板交換後リセット。",
    "keywords": [
      "H33",
      "機種違い",
      "電圧違い",
      "100V",
      "200V",
      "システム"
    ]
  },
  {
    "id": "pana-h97",
    "code": "H97",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外ファンモータ異常",
    "urgency": "high",
    "description": "室外ファンモータの拘束、回転数異常、または駆動素子不良を検知しました。",
    "possibleCauses": [
      "プロペラへの雪・枝等の噛み込み",
      "DCファンモータ内部故障",
      "基板ヒューズ溶断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "手回し確認",
        "detail": "ファンが軽く回るか確認。"
      },
      {
        "step": 2,
        "title": "基板ヒューズ確認",
        "detail": "ファン駆動ヒューズの導通確認。"
      }
    ],
    "resetMethod": "モータ交換後、電源リセット。",
    "keywords": [
      "室外ファン",
      "DCファン",
      "H97",
      "ファンロック"
    ]
  },
  {
    "id": "pana-h98",
    "code": "H98",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内高圧過昇保護（暖房時）",
    "urgency": "high",
    "description": "暖房運転中に室内熱交換器の温度が過度に上昇（約60℃以上）したため、保護停止しました。",
    "possibleCauses": [
      "室内機エアフィルターの極端な目詰まり",
      "フラップ閉じ・カーテンや家具による吹出口塞ぎ（ショートサーキット）",
      "室内ファン回転数低下"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィルター・吹出/吸込障害物確認",
        "detail": "フィルターのホコリを清掃し、吹出口の風の通り道を確保。"
      },
      {
        "step": 2,
        "title": "室内熱交センサ特性点検",
        "detail": "汚れがない場合は熱交サーミスタのズレを点検。"
      }
    ],
    "resetMethod": "フィルター清掃・冷却後、再運転。",
    "keywords": [
      "H98",
      "暖房高圧",
      "フィルター詰まり",
      "過昇保護",
      "室内機"
    ]
  },
  {
    "id": "pana-h99",
    "code": "H99",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内熱交凍結防止保護（冷房時）",
    "urgency": "medium",
    "description": "冷房・除湿運転中に室内熱交換器が氷点下付近まで低下（凍結の恐れ）したため保護停止しました。",
    "possibleCauses": [
      "冷媒ガス不足（ガス漏れによる低圧低下・局部着霜）",
      "室内フィルター・ファン・熱交フィンの目詰まりによる風量低下",
      "低温環境下での無理な冷房運転"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "熱交換器の着霜目視確認",
        "detail": "フィルター清掃と共に、熱交の一部だけが真っ白に凍結（ガス欠の典型症状）していないか確認。"
      },
      {
        "step": 2,
        "title": "低圧冷媒圧力測定",
        "detail": "ガス漏れがある場合はリーク修理と冷媒定量充填。"
      }
    ],
    "resetMethod": "解凍・清掃またはガス補充後、再運転。",
    "keywords": [
      "H99",
      "凍結防止",
      "霜",
      "ガス不足",
      "冷媒漏れ",
      "フィルター",
      "室内機"
    ]
  },
  {
    "id": "pana-l01",
    "code": "L01",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内ユニットグループ親機未設定・アドレス異常",
    "urgency": "medium",
    "description": "グループ制御配線において室内ユニットの親機（マスター）が検出できない、またはグループアドレス設定が異常です。",
    "possibleCauses": [
      "親機となる室内機のブレーカーOFF",
      "グループ設定の未完了・設定ミス"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "グループ設定・全機電源確認",
        "detail": "全室内機の電源を確認し、自動または手動でグループアドレスを再設定。"
      }
    ],
    "resetMethod": "設定修正後、電源リセット。",
    "keywords": [
      "L01",
      "L1",
      "アドレス",
      "親機",
      "グループ設定",
      "室内機"
    ]
  },
  {
    "id": "pana-l02",
    "code": "L02",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "システム",
    "title": "室内機・室外機 機種不一致エラー",
    "urgency": "high",
    "description": "接続されている室内ユニットと室外ユニットの組み合わせが非対応（例：GHP用とEHP用、世代違い等）です。",
    "possibleCauses": [
      "非対応シリーズの室内機・室外機を組み合わせて接続",
      "室内基板または室外基板の機種設定誤り"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室内外銘板型番の確認",
        "detail": "室内機と室外機のシリーズが適合組合せかメーカー仕様表と照合。"
      }
    ],
    "resetMethod": "適合機器・基板へ変更後、電源投入。",
    "keywords": [
      "L02",
      "L2",
      "機種不一致",
      "組合せ",
      "システム"
    ]
  },
  {
    "id": "pana-l03",
    "code": "L03",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "グループ制御 室内親機複数設定エラー",
    "urgency": "medium",
    "description": "1つのリモコングループ配線内に「親機」に設定された室内機が2台以上存在します。",
    "possibleCauses": [
      "2系統のグループ配線が誤って短絡接続された",
      "手元設定で親機が重複登録された"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "グループ設定初期化",
        "detail": "リモコン配線を確認し、自動アドレス／グループ設定をやり直す。"
      }
    ],
    "resetMethod": "設定修正後、電源リセット。",
    "keywords": [
      "L03",
      "L3",
      "親機重複",
      "グループ",
      "室内機"
    ]
  },
  {
    "id": "pana-l04",
    "code": "L04",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外ユニット系統アドレス重複",
    "urgency": "medium",
    "description": "同一の集中管理ラインやわたり通信線上で、複数の室外機に同じ系統アドレス番号が割り振られています。",
    "possibleCauses": [
      "別冷媒系統の室外機と通信線が接続されているのに系統アドレスが同じ(例:両方とも1番)"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外系統アドレス変更",
        "detail": "各冷媒系統の親室外機アドレスが1番、2番、3番…と重複しないようにスイッチ設定。"
      }
    ],
    "resetMethod": "アドレス変更後、電源リセット。",
    "keywords": [
      "L04",
      "L4",
      "系統アドレス",
      "アドレス重複",
      "集中管理",
      "室外機"
    ]
  },
  {
    "id": "pana-l07",
    "code": "L07",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "個別制御機にグループ配線誤接続",
    "urgency": "medium",
    "description": "個別設定の室内ユニットに対してグループ制御用の配線が接続されている、またはアドレス不整合があります。",
    "possibleCauses": [
      "リモコン配線の渡し間違い・グループ設定漏れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "配線とアドレスの確認",
        "detail": "意図通りの個別/グループ接続か配線とディップスイッチ・自動アドレスを確認。"
      }
    ],
    "resetMethod": "配線・設定修正後、電源リセット。",
    "keywords": [
      "L07",
      "L7",
      "グループ配線",
      "誤接続",
      "室内機"
    ]
  },
  {
    "id": "pana-l08",
    "code": "L08",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内ユニットアドレス未設定",
    "urgency": "medium",
    "description": "室内機のアドレスまたはグループアドレスが未設定の状態（新規据付や基板交換後）です。",
    "possibleCauses": [
      "新品室内基板交換後にアドレス書き込み・自動アドレスを行っていない"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "自動アドレスまたは手動アドレス設定",
        "detail": "メンテナンスリモコン設定または室外基板の自動アドレスボタンでアドレスを確定させる。"
      }
    ],
    "resetMethod": "アドレス設定完了後に復帰。",
    "keywords": [
      "L08",
      "L8",
      "アドレス未設定",
      "基板交換",
      "自動アドレス",
      "室内機"
    ]
  },
  {
    "id": "pana-l09",
    "code": "L09",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内ユニット能力コード未設定",
    "urgency": "medium",
    "description": "室内機サービス基板に交換した際など、室内ユニットの馬力（容量ランク）設定が未設定になっています。",
    "possibleCauses": [
      "サービス基板交換後の能力コード設定忘れ",
      "EEPROMデータの未登録"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室内能力コード設定",
        "detail": "有線リモコンの簡易メンテナンス設定（項目番号等）または基板プラグで機種馬力に合う能力コードを設定。"
      }
    ],
    "resetMethod": "能力設定後、電源リセット。",
    "keywords": [
      "L09",
      "L9",
      "能力未設定",
      "能力コード",
      "基板交換",
      "室内機"
    ]
  },
  {
    "id": "pana-l10",
    "code": "L10",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外ユニット能力コード未設定",
    "urgency": "medium",
    "description": "室外機サービス基板を交換した後など、室外ユニットの能力ランク（馬力）設定が行われていません。",
    "possibleCauses": [
      "室外基板交換後の能力設定ジャンパ・EEPROM設定忘れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "能力設定プラグ/設定書込確認",
        "detail": "旧室外基板からの設定アダプタ移植漏れや、ディップスイッチ設定をサービス資料に従い設定。"
      }
    ],
    "resetMethod": "能力設定後、電源再投入。",
    "keywords": [
      "L10",
      "能力未設定",
      "室外基板",
      "基板交換",
      "室外機"
    ]
  },
  {
    "id": "pana-l13",
    "code": "L13",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内ユニット機種設定異常",
    "urgency": "medium",
    "description": "室内基板に記憶されている室内機の型式（天カセ4方向、ダクト、壁掛等）設定が異常・不整合です。",
    "possibleCauses": [
      "室内基板交換時の機種コード設定ミス",
      "EEPROMデータ異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "機種設定コード再設定",
        "detail": "リモコンの詳細設定モードより、本体銘板に合致した室内機種コードを再登録。"
      }
    ],
    "resetMethod": "機種設定後、電源リセット。",
    "keywords": [
      "L13",
      "機種設定",
      "基板交換",
      "設定不良",
      "室内機"
    ]
  },
  {
    "id": "pana-p01",
    "code": "P01",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内ファンモータ保護装置作動（業務用）",
    "urgency": "high",
    "description": "業務用室内ファンモータの内部サーマルプロテクタが作動し停止しました。",
    "possibleCauses": [
      "フィルター目詰まりによる風量低下・過熱",
      "モータベアリング摩耗"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィルター清掃",
        "detail": "吸込フィルターの清掃。"
      }
    ],
    "resetMethod": "冷却後、電源リセット。",
    "keywords": [
      "P01",
      "室内ファン",
      "サーマル",
      "モータ過熱"
    ]
  },
  {
    "id": "pana-p02",
    "code": "P02",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機・送風機保護サーモ作動（過負荷停止）",
    "urgency": "high",
    "description": "圧縮機ケースサーモ、または過負荷保護装置が作動し、温度過昇・モータ過熱により停止しました。",
    "possibleCauses": [
      "冷媒ガス不足による過熱運転",
      "室外機ショートサーキットまたは通風閉塞による凝縮圧過昇",
      "保護サーモスイッチ自体の断線・接点不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機の吸込・吹出障害物確認",
        "detail": "室外機前面や背面の閉塞、フィンの目詰まりがないか点検。"
      },
      {
        "step": 2,
        "title": "冷媒圧力測定",
        "detail": "マニホールドゲージを接続し、ガス欠による高低圧過熱がないか測定。"
      }
    ],
    "resetMethod": "温度低下後、電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "P02",
      "保護サーモ",
      "圧縮機過熱",
      "過負荷",
      "ケースサーモ"
    ]
  },
  {
    "id": "pana-p03",
    "code": "P03",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機吐出ガス温度過昇異常",
    "urgency": "high",
    "description": "圧縮機の吐出ガス温度が規定値（約115℃〜120℃以上）を超過したため保護停止しました。",
    "possibleCauses": [
      "冷媒ガス漏れ・不足（ガス欠運転）",
      "電子膨張弁の開度固着・絞り不良",
      "吐出ガス温度サーミスタ不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷媒圧力・過熱度確認",
        "detail": "ゲージ圧力を測定し、低圧低下・高過熱度（ガス欠症状）がないか確認。"
      },
      {
        "step": 2,
        "title": "膨張弁パルス確認",
        "detail": "電子膨張弁コイルの通電・駆動音があるか点検。"
      }
    ],
    "resetMethod": "冷媒漏れ修理・補充後、電源リセット。",
    "keywords": [
      "P03",
      "吐出過熱",
      "吐出温度",
      "ガス欠",
      "冷媒不足"
    ]
  },
  {
    "id": "pana-p04",
    "code": "P04",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "高圧スイッチ作動（高圧圧力異常・業務用）",
    "urgency": "high",
    "description": "室外機の高圧圧力開閉器が作動し、圧縮機を保護停止しました。",
    "possibleCauses": [
      "室外フィン目詰まり",
      "室外ファン停止",
      "閉鎖弁全閉",
      "過充填"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィン洗浄とバルブ確認",
        "detail": "室外フィン清掃、弁全開確認。"
      }
    ],
    "resetMethod": "高圧低下後、電源リセット。",
    "keywords": [
      "P04",
      "高圧スイッチ",
      "高圧異常",
      "圧力開閉器"
    ]
  },
  {
    "id": "pana-p05",
    "code": "P05",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "電源逆相・欠相検知（業務用）",
    "urgency": "high",
    "description": "三相電源の逆相または欠相を検知し、圧縮機の逆回転防止のため停止しました。",
    "possibleCauses": [
      "一次側三相電源の相順間違い",
      "ブレーカー欠相"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "検相確認",
        "detail": "検相器で相回転を確認し2線を入れ替え。"
      }
    ],
    "resetMethod": "結線修正後、電源再投入。",
    "keywords": [
      "P05",
      "逆相",
      "欠相",
      "業務用"
    ]
  },
  {
    "id": "pana-p09",
    "code": "P09",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "天井パネルコネクタ接続不良",
    "urgency": "medium",
    "description": "天井カセット形室内機の化粧パネルに接続されるコネクタ（ルーバー、表示部等）が未接続または接触不良です。",
    "possibleCauses": [
      "化粧パネルコネクタの差し込み忘れ・半嵌合",
      "ルーバー用ハーネスの断線・挟み込み",
      "室内機制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "パネルコネクタ確認",
        "detail": "天井パネルから室内電装箱へのコネクタ（CN-DISP, CN-LOUVER等）が確実にロックされているか確認。"
      }
    ],
    "resetMethod": "コネクタ確実接続後、リモコンリセット。",
    "keywords": [
      "P09",
      "天井パネル",
      "化粧パネル",
      "コネクタ抜け",
      "ルーバー配線"
    ]
  },
  {
    "id": "pana-p10",
    "code": "P10",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "ドレン水位異常（フロートスイッチ作動・業務用）",
    "urgency": "high",
    "description": "業務用室内機ドレンパンの満水を検知し、フロートスイッチが作動しました。",
    "possibleCauses": [
      "ドレンポンプ故障",
      "ドレン配管スライム詰まり",
      "フロートSW固着"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ドレンパン確認",
        "detail": "満水なら手動排水し配管バキューム清掃。"
      },
      {
        "step": 2,
        "title": "フロート導通測定",
        "detail": "テスターで接点開閉チェック。"
      }
    ],
    "resetMethod": "排水後、電源リセット。",
    "keywords": [
      "P10",
      "ドレン",
      "水位",
      "フロート",
      "水漏れ",
      "排水"
    ]
  },
  {
    "id": "pana-p12",
    "code": "P12",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "室内DCファンモータ異常",
    "urgency": "high",
    "description": "室内DCファンモータの回転数が所定値以下、または回転フィードバック信号が途絶え拘束停止しました。",
    "possibleCauses": [
      "シロッコファンへの異物挟み込み・接触",
      "室内ファンモータ内部のホールIC・コイル不良",
      "室内制御基板のファン駆動電源不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの手回し点検",
        "detail": "電源OFF状態でシロッコファンを手で回し、引っかかりや擦れ音がないか確認。"
      },
      {
        "step": 2,
        "title": "モータコネクタ電圧測定",
        "detail": "基板〜ファンコネクタ間のDC電圧（DC300V系、Vcc15V、回転指令Vsp）をテスター確認。"
      }
    ],
    "resetMethod": "モータまたは基板交換後、電源リセット。",
    "keywords": [
      "P12",
      "室内ファン",
      "DCファン",
      "ファンロック",
      "回転異常"
    ]
  },
  {
    "id": "pana-p15",
    "code": "P15",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "完全冷媒ガス欠異常（ガス漏れ検知）",
    "urgency": "high",
    "description": "運転中の吐出温度・吸入温度・熱交温度差から、冷媒ガスがほぼ完全に抜けきっていると判定し停止しました。",
    "possibleCauses": [
      "配管フレア接続部・ロウ付け部の冷媒漏洩（全ガス欠）",
      "熱交換器ピンホール腐食によるガス抜け",
      "閉鎖弁（サービスバルブ）の開け忘れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷媒圧力・バルブ確認",
        "detail": "サービスバルブ全開確認後、マニホールドゲージを繋いで配管内圧力を測定（大気圧付近なら全ガス抜け）。"
      },
      {
        "step": 2,
        "title": "窒素気密試験・漏洩箇所特定",
        "detail": "窒素加圧と石鹸水/リークディテクタで漏れ箇所を修理し、真空引き後規定量チャージ。"
      }
    ],
    "resetMethod": "漏洩修理・冷媒定量充填後、電源リセット。",
    "keywords": [
      "P15",
      "ガス欠",
      "冷媒漏れ",
      "ガス漏れ",
      "冷えない",
      "暖まらない",
      "室外機"
    ]
  },
  {
    "id": "pana-p16",
    "code": "P16",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機過電流保護動作",
    "urgency": "high",
    "description": "圧縮機への供給電流が継続的に定格上限を超過したため、過電流保護により停止しました。",
    "possibleCauses": [
      "凝縮圧力過昇（室外機フィン詰まり・ショートサーキット）",
      "電源電圧低下・相間電圧アンバランス",
      "圧縮機の摺動部劣化・ロック"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源電圧・電流値測定",
        "detail": "負荷時の電源電圧と各相電流を計測。"
      },
      {
        "step": 2,
        "title": "室外機放熱環境確認",
        "detail": "アルミフィン汚れや通風障害がないか点検。"
      }
    ],
    "resetMethod": "負荷原因解消後、電源リセット。",
    "keywords": [
      "P16",
      "過電流",
      "圧縮機",
      "過負荷",
      "室外機"
    ]
  },
  {
    "id": "pana-p17",
    "code": "P17",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機2 吐出ガス温度過昇異常",
    "urgency": "high",
    "description": "2号機圧縮機の吐出温度が規定上限値を超過したため保護停止しました。",
    "possibleCauses": [
      "冷媒ガス不足",
      "2号機側電子膨張弁の絞り詰まり",
      "TD2サーミスタ異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "低圧圧力・過熱度測定",
        "detail": "ガス欠および膨張弁の動作不良を点検。"
      }
    ],
    "resetMethod": "ガス補充・修理後、電源リセット。",
    "keywords": [
      "P17",
      "吐出温度",
      "圧縮機2",
      "過熱",
      "冷媒不足",
      "室外機"
    ]
  },
  {
    "id": "pana-p19",
    "code": "P19",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "四方弁ロック異常（冷暖切替不良）",
    "urgency": "medium",
    "description": "四方切換弁への切替指令に対して冷媒配管の温度変化が得られず、冷暖切替不良と判断しました。",
    "possibleCauses": [
      "四方弁電磁コイルの断線・コネクタ抜け",
      "四方弁本体内部ピストンの固着（ロック）",
      "極度の冷媒ガス不足（圧力差不足で切り替わらない）",
      "室外基板の四方弁リレー不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "四方弁コイル電圧・抵抗点検",
        "detail": "暖房運転時にコイルコネクタにAC100V/200Vが出力されているか、コイル導通抵抗があるか確認。"
      },
      {
        "step": 2,
        "title": "ガス圧力確認",
        "detail": "差圧がないと切り替わらないため冷媒量も点検。"
      }
    ],
    "resetMethod": "コイル/弁交換後、電源リセット。",
    "keywords": [
      "P19",
      "四方弁",
      "冷暖切替",
      "暖まらない",
      "冷えない",
      "室外機"
    ]
  },
  {
    "id": "pana-p20",
    "code": "P20",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "冷媒高圧保護異常（高圧カット）",
    "urgency": "high",
    "description": "冷媒高圧圧力が異常上昇（高圧圧力センサまたは保護値超過）し、保護停止しました。",
    "possibleCauses": [
      "室外機アルミフィンの目詰まり・ショートサーキット",
      "室外ファン不回転・回転数低下",
      "冷媒過充填（オーバーチャージ）",
      "室内機フィルター詰まり（暖房運転時）"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "高圧ゲージ圧・ファン点検",
        "detail": "室外ファンが回っているか確認し、高圧側ゲージ圧力を測定。フィンやフィルターの汚れを清掃。"
      }
    ],
    "resetMethod": "放熱改善後、電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "P20",
      "高圧異常",
      "高圧カット",
      "放熱不良",
      "フィン詰まり",
      "室外機"
    ]
  },
  {
    "id": "pana-p22",
    "code": "P22",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "室外送風機（ファンモータ）異常",
    "urgency": "high",
    "description": "室外ファンモータが拘束回転不能、または強風による逆回転・基板ファン駆動回路異常を検知しました。",
    "possibleCauses": [
      "室外プロペラファンへの異物挟み込み・凍結ロック",
      "強風（台風や季節風の吹き込み）による逆回転過負荷",
      "室外ファンモータ故障・基板ヒューズ溶断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "プロペラファンの回転確認",
        "detail": "手で回して軽く回転するか、ガードへの干渉がないか確認。"
      },
      {
        "step": 2,
        "title": "ファンモータ抵抗測定",
        "detail": "モータ巻線抵抗およびリード線の断線・焼損を点検。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "P22",
      "室外ファン",
      "ファンモータ",
      "プロペラ",
      "逆風"
    ]
  },
  {
    "id": "pana-p26",
    "code": "P26",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "圧縮機インバータ過電流遮断（IDC動作）",
    "urgency": "high",
    "description": "インバータ回路に許容値を超える直流過電流（IDC）が流れたことを検知し、パワーモジュール保護のため即時停止しました。",
    "possibleCauses": [
      "室外機インバータ基板（IPMパワートランジスタ）の短絡破損",
      "圧縮機モータ内部ショート・巻線間短絡",
      "閉鎖弁全閉での運転開始による極度高圧"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "閉鎖弁の開状態確認",
        "detail": "液管・ガス管のサービスバルブが全開になっているか確認。"
      },
      {
        "step": 2,
        "title": "圧縮機メガ測定",
        "detail": "端子配線を外し、圧縮機端子とアース間の絶縁抵抗（1MΩ以上必須）および相間抵抗を測定。"
      },
      {
        "step": 3,
        "title": "IPM素子導通チェック",
        "detail": "インバータ基板のP-U, P-V, P-WおよびN-U, N-V, N-W間のダイオード導通・短絡をテスター点検。"
      }
    ],
    "resetMethod": "基板または圧縮機交換後、電源リセット。",
    "keywords": [
      "P26",
      "過電流",
      "IDC",
      "IPM",
      "インバータ破損",
      "パワトラ"
    ]
  },
  {
    "id": "pana-p29",
    "code": "P29",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室外機",
    "title": "インバータ圧縮機始動不良（位置検出異常・起動失敗）",
    "urgency": "high",
    "description": "室外機のインバーター圧縮機を起動する際、所定時間内に圧縮機が回転を開始しない、または位置検出信号が得られない場合に検知して即時停止します。",
    "possibleCauses": [
      "圧縮機（コンプレッサー）のメカロック・焼き付き・絶縁劣化",
      "室外機インバーター制御基板（IPDU基板）の故障・パワーモジュール（IPM）不良",
      "圧縮機動力線（U・V・W相）の抜け・断線・端子ネジ緩み・欠相",
      "冷媒過充填または液バックによる液圧縮ロック",
      "DCCT（直流電流センサー）検出回路の故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "起動音・振動の確認",
        "detail": "電源リセット後、圧縮機起動時に『ブーン』という唸り音や振動だけで回転せず停止するか確認。"
      },
      {
        "step": 2,
        "title": "動力配線・端子部の点検",
        "detail": "ブレーカー遮断後、インバータ基板から圧縮機端子台までのU・V・W線に端子緩み、コネクタ抜け、焼け焦げ、断線がないか確認。"
      },
      {
        "step": 3,
        "title": "圧縮機単体の巻線抵抗・メガ測定",
        "detail": "端子配線を外し、U-V, V-W, W-U相間の抵抗値が均一か（アンバランスがないか）、および各端子とアース間の絶縁抵抗（メガ測定：1MΩ以上）を測定。異常値なら圧縮機交換。"
      },
      {
        "step": 4,
        "title": "インバータ基板（IPDU）の出力点検",
        "detail": "圧縮機本体に異常がない場合、基板側のパワーモジュール（IPM）素子短絡・欠相出力の可能性が高いため、室外機インバータ基板を交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後ON。重故障のため再発時は運転停止し圧縮機または基板の交換が必要。",
    "keywords": [
      "P29",
      "始動不良",
      "圧縮機ロック",
      "コンプレッサー",
      "インバータ",
      "位置検出",
      "室外機",
      "IPDU",
      "欠相",
      "起動失敗"
    ]
  },
  {
    "id": "pana-p30",
    "code": "P30",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "グループ制御内 子機ユニット異常警報",
    "urgency": "medium",
    "description": "複数台グループ制御されている室内機のうち、子機（従機）側のいずれかで保護装置や異常が発生しました。",
    "possibleCauses": [
      "子機室内機のドレン異常・センサ異常・ファン異常等"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "異常子機の号機特定",
        "detail": "リモコンの点検モードまたは各子機の基板LEDを確認し、元の異常コード（P10, F02等）を切り分け。"
      }
    ],
    "resetMethod": "該当子機の異常原因解消後、電源リセット。",
    "keywords": [
      "P30",
      "グループ制御",
      "子機異常",
      "親機",
      "室内機"
    ]
  },
  {
    "id": "pana-p31",
    "code": "P31",
    "maker": "panasonic",
    "makerName": "パナソニック",
    "unit": "室内機",
    "title": "他の室内ユニット異常（グループ連動停止）",
    "urgency": "medium",
    "description": "連動グループ内の別室内機（またはシステム内の他機）が異常停止したため、連動して停止・警報を表示しています。",
    "possibleCauses": [
      "グループ内または別リモコン接続機の異常発生"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "全号機のエラーコード確認",
        "detail": "同じリモコン配下または同系統のすべての室内機表示を確認し、主原因となるエラーコードを特定。"
      }
    ],
    "resetMethod": "主原因となるユニット復旧後、電源リセット。",
    "keywords": [
      "P31",
      "連動停止",
      "グループ",
      "他機異常",
      "室内機"
    ]
  },
  {
    "id": "toshiba-04",
    "code": "04",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "通信・その他",
    "title": "シリアル信号異常（室内-室外間通信異常）",
    "urgency": "high",
    "description": "東芝室内機自己診断コード04（E04相当）。室内機と室外機間のシリアル通信信号が届いていません。",
    "possibleCauses": [
      "渡り線の誤配線・断線",
      "室外機ブレーカーOFF",
      "通信回路故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外電源と配線確認",
        "detail": "室外ブレーカー投入と1-2-3番端子確認。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "04",
      "シリアル通信",
      "渡り線",
      "自己診断"
    ]
  },
  {
    "id": "toshiba-08",
    "code": "08",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "ドレン水位異常（フロートスイッチ作動）",
    "urgency": "high",
    "description": "東芝自己診断コード08（P10相当）。ドレンパン水位が規定を超えて停止しました。",
    "possibleCauses": [
      "ドレンポンプ故障",
      "ドレン配管詰まり",
      "フロート固着"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "排水と通水テスト",
        "detail": "ドレンパン排水および配管バキューム清掃。"
      }
    ],
    "resetMethod": "排水後、電源リセット。",
    "keywords": [
      "08",
      "ドレン",
      "水位",
      "フロート",
      "水漏れ"
    ]
  },
  {
    "id": "toshiba-0a",
    "code": "0A",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内ファンモータ異常（拘束・ロック）",
    "urgency": "high",
    "description": "室内機自己診断コード0A（P01相当）。室内ファンの回転数が検出できません。",
    "possibleCauses": [
      "ファンへの異物挟み込み",
      "モータ固着",
      "基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "手回し点検",
        "detail": "ファンが軽く回るか点検。"
      }
    ],
    "resetMethod": "モータ交換後、電源リセット。",
    "keywords": [
      "0A",
      "室内ファン",
      "自己診断"
    ]
  },
  {
    "id": "toshiba-0c",
    "code": "0C",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内吸込温度センサ (TA) 異常",
    "urgency": "medium",
    "description": "室内吸込センサ（TA）の断線または短絡です（F10相当）。",
    "possibleCauses": [
      "TAセンサ断線・外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "テスターで抵抗測定。"
      }
    ],
    "resetMethod": "センサ交換後、リセット。",
    "keywords": [
      "0C",
      "TA",
      "吸込センサ"
    ]
  },
  {
    "id": "toshiba-c05",
    "code": "C05",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "通信・その他",
    "title": "集中制御機器通信異常（送信異常）",
    "urgency": "medium",
    "description": "TCC-LINK集中制御機器ラインで信号送信ができません。",
    "possibleCauses": [
      "集中配線の断線・ショート",
      "集中機器の電源遮断",
      "終端抵抗重複"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "集中ライン配線確認",
        "detail": "端子の緩みおよび終端抵抗設定確認。"
      }
    ],
    "resetMethod": "配線修正後、再起動。",
    "keywords": [
      "C05",
      "集中制御",
      "TCC-LINK"
    ]
  },
  {
    "id": "toshiba-e01",
    "code": "E01",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "リモコン",
    "title": "リモコン-室内機通信異常（室内機受信不良）",
    "urgency": "high",
    "description": "ワイヤードリモコンと室内機間の通信において室内機が信号を受信できません。",
    "possibleCauses": [
      "リモコン線の断線・接触不良",
      "リモコン故障",
      "基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "A-B端子電圧測定",
        "detail": "室内機A-B端子間のDC電圧測定。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "E01",
      "リモコン",
      "通信",
      "A-B端子"
    ]
  },
  {
    "id": "toshiba-e02",
    "code": "E02",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "リモコン",
    "title": "リモコン送信不良（送信回路エラー）",
    "urgency": "medium",
    "description": "ワイヤードリモコンから室内機へ向けて通信信号が正常に送信できません。",
    "possibleCauses": [
      "リモコン配線（A・B線）の断線・接触不良",
      "他系統配線との混触・短絡",
      "リモコン本体基板の故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコン線A-B点検",
        "detail": "端子台の緩み・電圧（DC約15〜18V）を測定。"
      }
    ],
    "resetMethod": "配線修理・リモコン交換後、リセット。",
    "keywords": [
      "E02",
      "E2",
      "リモコン",
      "送信不良",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e03",
    "code": "E03",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内機⇔リモコン間 定期通信エラー",
    "urgency": "high",
    "description": "室内ユニットがリモコンまたは集中管理機器からの定期通信を所定時間受信できません。",
    "possibleCauses": [
      "リモコン線の断線・抜け",
      "リモコン本体の故障",
      "室内制御基板（P板）通信回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコン配線導通・電圧点検",
        "detail": "室内端子A-B間の導通と電圧、リモコン表示状態を確認。"
      }
    ],
    "resetMethod": "配線修正後、電源リセット。",
    "keywords": [
      "E03",
      "E3",
      "定期通信",
      "リモコン",
      "通信エラー",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e04",
    "code": "E04",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "通信・その他",
    "title": "室内-室外間通信異常（シリアルエラー）",
    "urgency": "high",
    "description": "室内機と室外機間のシリアル通信が成立していません。",
    "possibleCauses": [
      "室内外渡り線の誤配線・緩み",
      "室外機電源遮断",
      "基板通信回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外通電ランプ確認",
        "detail": "室外機への通電確認と2-3番DC電圧測定。"
      }
    ],
    "resetMethod": "配線修正後、電源リセット。",
    "keywords": [
      "E04",
      "シリアル",
      "通信異常",
      "渡り線"
    ]
  },
  {
    "id": "toshiba-e06",
    "code": "E06",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "システム",
    "title": "室内外通信途絶・室内機認識台数減少",
    "urgency": "high",
    "description": "室外機と室内機の間のシリアル通信が途中で途絶え、認識されていた室内機台数が減少しました。",
    "possibleCauses": [
      "一部室内機の電源ブレーカー遮断",
      "U3/U4渡り配線の断線・端子緩み",
      "室内または室外基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "全室内機ブレーカー・U3/U4確認",
        "detail": "同じ冷媒系統にぶら下がる全ての室内機の通電とU3/U4配線接続を点検。"
      }
    ],
    "resetMethod": "電源投入・配線修復後、リセット。",
    "keywords": [
      "E06",
      "E6",
      "台数減少",
      "U3U4",
      "室内外通信",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e07",
    "code": "E07",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "システム",
    "title": "室内・室外機間 通信受信不良",
    "urgency": "high",
    "description": "室内機または室外機側で、相手ユニットからの制御通信データを正常に受信できない状態です。",
    "possibleCauses": [
      "U3/U4通信線の誤配線・ノイズ混入",
      "終端抵抗設定の不備（マルチ系）",
      "通信用ヒューズ溶断・基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "渡り線・シールドアース確認",
        "detail": "U3/U4通信線と電源線の離隔、端子増し締めを確認。"
      }
    ],
    "resetMethod": "配線修正後、電源再投入。",
    "keywords": [
      "E07",
      "E7",
      "受信不良",
      "U3U4",
      "通信",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e08",
    "code": "E08",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "システム",
    "title": "室内ユニットアドレス重複",
    "urgency": "medium",
    "description": "同一冷媒系統内において、同じ号機アドレス番号を持つ室内機が2台以上存在します。",
    "possibleCauses": [
      "自動アドレス完了後の増設・配線変更",
      "手動アドレス（DN設定）の番号重複"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "アドレス確認・自動アドレス再設定",
        "detail": "リモコン設定画面から室内アドレス（DN 12/13/14等）の重複を確認・修正。"
      }
    ],
    "resetMethod": "アドレス重複解消後、電源リセット。",
    "keywords": [
      "E08",
      "E8",
      "アドレス重複",
      "DN設定",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e10",
    "code": "E10",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内基板 CPU間通信異常",
    "urgency": "high",
    "description": "室内プリント基板内部のメインマイコンと、ファンモータ制御マイコン（またはMCU）間の通信エラーです。",
    "possibleCauses": [
      "室内機メイン基板不良",
      "DCファンモータからのノイズ干渉・モータ内部ショート"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセットおよびファンコネクタ切り分け",
        "detail": "ファンコネクタを抜いた状態で通電し、エラーが変化するか確認（基板かモータかの切り分け）。"
      }
    ],
    "resetMethod": "室内基板またはファンモータ交換後、電源リセット。",
    "keywords": [
      "E10",
      "CPU通信",
      "マイコン",
      "室内基板",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e11",
    "code": "E11",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内機⇔オプション機器間通信エラー",
    "urgency": "low",
    "description": "室内機とオプション機器（別売インターフェース基板、リモコンアダプタ等）間の通信が途絶えました。",
    "possibleCauses": [
      "オプション基板接続ハーネスの抜け",
      "オプション機器側の故障・電源断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "オプション配線点検",
        "detail": "室内電装箱内のオプション接続コネクタを点検。"
      }
    ],
    "resetMethod": "再接続後、電源リセット。",
    "keywords": [
      "E11",
      "オプション",
      "通信エラー",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e12",
    "code": "E12",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "システム",
    "title": "自動アドレス開始エラー",
    "urgency": "medium",
    "description": "自動アドレス実行条件を満たしていない、または他系統通信の混乱によりアドレス設定を開始できません。",
    "possibleCauses": [
      "室内機の電源未投入・渡り配線断線",
      "別系統との誤配線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "配線と全機電源確認",
        "detail": "補助コードにより室内外通信か室外間通信かを切り分けて配線を点検。"
      }
    ],
    "resetMethod": "修復後、自動アドレス再実行。",
    "keywords": [
      "E12",
      "自動アドレス",
      "設定エラー",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e15",
    "code": "E15",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "システム",
    "title": "自動アドレス時 室内ユニット不在エラー",
    "urgency": "high",
    "description": "自動アドレス設定中に応答する室内機が1台も見つからない（通信線断線・室内未通電）状態です。",
    "possibleCauses": [
      "室内機ブレーカーが全てOFF",
      "U3/U4連絡線の断線・未接続"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室内電源とU3/U4連絡線点検",
        "detail": "室外〜室内間の渡り通信線が正しくつながっているか確認。"
      }
    ],
    "resetMethod": "電源投入・配線接続後、再投入。",
    "keywords": [
      "E15",
      "室内不在",
      "自動アドレス",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e16",
    "code": "E16",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "システム",
    "title": "室内機接続台数・合計容量オーバー",
    "urgency": "high",
    "description": "1台の室外機に接続されている室内機の台数または合計容量（馬力）がメーカー規定上限を超えています。",
    "possibleCauses": [
      "別系統の室内機渡り線が誤って繋がっている",
      "規定台数超過の誤設計・誤配線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "接続台数と系統確認",
        "detail": "通信線で連結されている室内機台数が室外機の対応台数以下か確認。"
      }
    ],
    "resetMethod": "配線修正後、電源リセット。",
    "keywords": [
      "E16",
      "台数オーバー",
      "容量オーバー",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e18",
    "code": "E18",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内親子間 定期通信異常（ツイン・トリプル子機異常）",
    "urgency": "medium",
    "description": "グループ制御中の親室内機と子（フォロワー）室内機間の定期通信が途絶えました。",
    "possibleCauses": [
      "子機側室内機の電源ブレーカーOFF",
      "グループ用A-B渡りリモコン線の断線・緩み"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "子機電源・渡り線確認",
        "detail": "各室内機の通電状況とグループ間配線を確認。"
      }
    ],
    "resetMethod": "電源投入・修復後、リセット。",
    "keywords": [
      "E18",
      "親子通信",
      "ツイン",
      "グループ",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e20",
    "code": "E20",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "システム",
    "title": "自動アドレス中 配管・通信不一致エラー",
    "urgency": "high",
    "description": "自動アドレス時の試運転チェックにより、冷媒配管が繋がっている室外機と通信線が繋がっている室外機が食い違っていることを検知しました。",
    "possibleCauses": [
      "隣接系統間での連絡線（U3/U4）テレコ接続"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷媒配管と通信線系統の再照合",
        "detail": "どの室外機の系統へどの室内機配管が向かっているか確認し、U3/U4配線を修正。"
      }
    ],
    "resetMethod": "配線修正後、自動アドレスやり直し。",
    "keywords": [
      "E20",
      "配管通信不一致",
      "クロス配線",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e25",
    "code": "E25",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "従室外機アドレス設定重複",
    "urgency": "medium",
    "description": "連結マルチ室外機のターミナル（従機）アドレスが重複して設定されています。",
    "possibleCauses": [
      "室外基板上の号機アドレススイッチ設定誤り"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外アドレスSW設定確認",
        "detail": "各室外機の基板設定スイッチが重複しないよう修正。"
      }
    ],
    "resetMethod": "設定変更後、電源リセット。",
    "keywords": [
      "E25",
      "室外アドレス",
      "マルチ",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e26",
    "code": "E26",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外機間通信受信不良・室外機台数減少",
    "urgency": "high",
    "description": "連結マルチ室外機において、親機と子機（ヘッダー/フォロワー）間のU5/U6通信が途絶え、認識台数が減っています。",
    "possibleCauses": [
      "従室外機のブレーカー断",
      "室外機間連絡線の断線・抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "全室外機通電と室外間線確認",
        "detail": "全ての室外機に電気が来ているか、室外間通信端子が抜けていないか点検。"
      }
    ],
    "resetMethod": "電源投入・修復後、リセット。",
    "keywords": [
      "E26",
      "室外台数減少",
      "室外間通信",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e28",
    "code": "E28",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "従室外ユニット側異常（フォロワー異常）",
    "urgency": "high",
    "description": "マルチ連結された従（フォロワー）室外機のいずれかで保護停止等の異常が発生しています。",
    "possibleCauses": [
      "従室外機側のファン、圧縮機、IPDU基板等の故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "従室外機の7セグ/LED表示確認",
        "detail": "親機ではなくエラーを出している従室外機の基板表示から原因コードを特定。"
      }
    ],
    "resetMethod": "従室外機の原因修復後、リセット。",
    "keywords": [
      "E28",
      "従室外機",
      "フォロワー",
      "マルチ",
      "東芝"
    ]
  },
  {
    "id": "toshiba-e31",
    "code": "E31",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "IPDU通信異常（室外制御基板〜インバータ通信異常）",
    "urgency": "high",
    "description": "室外機のメイン制御基板（I/F基板）とインバータ（IPDU）基板間の内部通信が途絶えました。",
    "possibleCauses": [
      "I/F基板〜IPDU基板間の通信ケーブル抜け・断線",
      "IPDU基板の制御電源ヒューズ溶断",
      "IPDU基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外内部通信線・LED確認",
        "detail": "IPDU基板のパイロットLEDが点灯しているか、I/F基板とのハーネスが抜けていないか確認。"
      }
    ],
    "resetMethod": "基板・配線修復後、電源リセット。",
    "keywords": [
      "E31",
      "IPDU",
      "基板間通信",
      "インバータ",
      "東芝"
    ]
  },
  {
    "id": "toshiba-f01",
    "code": "F01",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内熱交センサ (TCJ) 異常",
    "urgency": "medium",
    "description": "室内熱交換器の配管温度センサ（TCJセンサ）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TCJサーミスタの断線・ショート",
      "コネクタ外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "テスターで抵抗測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F01",
      "TCJ",
      "熱交センサ",
      "サーミスタ"
    ]
  },
  {
    "id": "toshiba-f02",
    "code": "F02",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内熱交温度センサ（TC）異常",
    "urgency": "medium",
    "description": "室内熱交換器の液側温度センサ（TC）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TCサーミスタ素子の断線・ショート",
      "室内基板コネクタ抜け・接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "TCサーミスタ抵抗測定",
        "detail": "コネクタを外し、抵抗値（25℃で約10kΩ）を測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F02",
      "TCセンサ",
      "室内熱交",
      "サーミスタ"
    ]
  },
  {
    "id": "toshiba-f04",
    "code": "F04",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "吐出温度センサ (TD1) 異常",
    "urgency": "high",
    "description": "室外機圧縮機の吐出温度センサ（TD1）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TD1センサ断線・ショート",
      "ホルダー脱落"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "取付確認と抵抗測定",
        "detail": "固定状態確認および抵抗測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F04",
      "TD1",
      "吐出センサ",
      "室外機"
    ]
  },
  {
    "id": "toshiba-f06",
    "code": "F06",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外熱交温度センサ（TE/TS）異常",
    "urgency": "medium",
    "description": "室外機熱交換器の温度センサ（TE/TS）の断線または短絡を検知しました。",
    "possibleCauses": [
      "室外熱交サーミスタ不良",
      "室外基板コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "テスターで温度抵抗特性を点検。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F06",
      "TEセンサ",
      "TSセンサ",
      "室外熱交"
    ]
  },
  {
    "id": "toshiba-f07",
    "code": "F07",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外液温センサ (TL) 異常",
    "urgency": "medium",
    "description": "室外機液管温度センサ（TL）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TLサーミスタ断線・ショート",
      "室外基板コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "TLサーミスタ抵抗測定",
        "detail": "テスターで抵抗特性を測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F07",
      "TLセンサ",
      "液温",
      "サーミスタ",
      "東芝"
    ]
  },
  {
    "id": "toshiba-f08",
    "code": "F08",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外外気温センサ（TO）異常",
    "urgency": "low",
    "description": "室外機外気温度センサ（TO）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TOサーミスタ断線・ショート",
      "リード線の腐食・断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "25℃で約10kΩを示すか確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F08",
      "TOセンサ",
      "外気温度",
      "外気温サーミスタ"
    ]
  },
  {
    "id": "toshiba-f10",
    "code": "F10",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内吸込空気温度センサ (TA) 異常",
    "urgency": "medium",
    "description": "室内ユニット吸込温度センサ（TA）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TAサーミスタ断線・ショート",
      "基板コネクタ外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "TAサーミスタ抵抗測定",
        "detail": "25℃で約10kΩを示すか確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F10",
      "TAセンサ",
      "吸込温度",
      "室温",
      "サーミスタ",
      "東芝"
    ]
  },
  {
    "id": "toshiba-f12",
    "code": "F12",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外吸入温度センサ (TS1) 異常",
    "urgency": "medium",
    "description": "室外機の圧縮機吸入管温度センサ（TS1）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TS1サーミスタ断線・ショート",
      "コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "TS1抵抗測定",
        "detail": "テスターで抵抗測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "F12",
      "TS1",
      "吸入温度",
      "サーミスタ",
      "東芝"
    ]
  },
  {
    "id": "toshiba-f13",
    "code": "F13",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "ヒートシンク温度センサ (TH) 異常",
    "urgency": "medium",
    "description": "IPDU（インバータ基板）放熱板の温度センサ（TH）の異常（断線・短絡）を検知しました。",
    "possibleCauses": [
      "THセンサ断線・IPDU基板内蔵センサ不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "IPDU基板点検",
        "detail": "一体型の場合はIPDU基板交換。"
      }
    ],
    "resetMethod": "基板/センサ交換後、リセット。",
    "keywords": [
      "F13",
      "ヒートシンク",
      "THセンサ",
      "IPDU",
      "東芝"
    ]
  },
  {
    "id": "toshiba-f15",
    "code": "F15",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外温度センサ (TE/TL) 誤接続",
    "urgency": "medium",
    "description": "室外熱交換器温度センサ（TE）と液管センサ（TL）が逆差し・誤接続されていると判定しました。",
    "possibleCauses": [
      "メンテナンス時のTEセンサとTLセンサコネクタの差し間違い"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コネクタ色・記号照合",
        "detail": "基板上のシルク印刷とリード線色が一致しているか確認。"
      }
    ],
    "resetMethod": "正しい位置へ差し直し後、電源リセット。",
    "keywords": [
      "F15",
      "センサ誤接続",
      "テレコ",
      "TE",
      "TL",
      "東芝"
    ]
  },
  {
    "id": "toshiba-h01",
    "code": "H01",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "コンプレッサーブレークダウン（圧縮機破損・過電流）",
    "urgency": "high",
    "description": "圧縮機モータの過電流、モータロック、またはインバータ破損による停止です。",
    "possibleCauses": [
      "圧縮機焼き付き・ロック",
      "圧縮機モータ地絡・短絡",
      "IGBTパワトラ破損"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "メガ測定",
        "detail": "圧縮機アース間メガ測定（1MΩ以上）。"
      },
      {
        "step": 2,
        "title": "巻線抵抗測定",
        "detail": "各相間バランス確認。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "H01",
      "コンプレッサー破損",
      "過電流",
      "ブレークダウン",
      "ロック"
    ]
  },
  {
    "id": "toshiba-h02",
    "code": "H02",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "圧縮機メカロック異常",
    "urgency": "high",
    "description": "圧縮機の回転が機械的に拘束され、起動トルクをかけても回転しない状態を検知しました。",
    "possibleCauses": [
      "圧縮機内部のベアリング焼き付き・ピストンロック",
      "液冷媒寝込みによる液圧縮ロック",
      "クランクケースヒータ断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "クランクケースヒータ通電確認",
        "detail": "ヒータに通電され圧縮機底部が温まっているか確認。"
      },
      {
        "step": 2,
        "title": "圧縮機交換判断",
        "detail": "均圧後も唸るだけで起動しない場合は圧縮機交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→5分後ON。",
    "keywords": [
      "H02",
      "圧縮機ロック",
      "コンプレッサー焼き付き",
      "ロック"
    ]
  },
  {
    "id": "toshiba-h03",
    "code": "H03",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外機電流検出回路異常",
    "urgency": "medium",
    "description": "室外基板の電流検出センサー（CT回路）において、圧縮機停止中にもかかわらず電流値を検知するなど回路異常を検出しました。",
    "possibleCauses": [
      "室外制御基板（IPDU基板）の電流検出アンプ不良",
      "CTセンサの断線・特性ズレ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "基板交換",
        "detail": "CT一体型基板のため、室外制御基板（IPDU）を交換。"
      }
    ],
    "resetMethod": "基板交換後、電源リセット。",
    "keywords": [
      "H03",
      "電流検出",
      "CT回路",
      "IPDU"
    ]
  },
  {
    "id": "toshiba-h06",
    "code": "H06",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外機低圧系保護動作（低圧カット）",
    "urgency": "high",
    "description": "冷凍サイクルの低圧圧力が異常低下（設定値約0.03〜0.05MPa以下）し、低圧スイッチが作動しました。",
    "possibleCauses": [
      "冷媒ガス漏れ・全ガス欠",
      "電子膨張弁の全閉固着・ストレーナ閉塞",
      "低圧圧力スイッチ自体の接点不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "低圧ゲージ圧力測定",
        "detail": "マニホールドを接続し、配管内の残留ガス圧力を測定。"
      },
      {
        "step": 2,
        "title": "ガス漏れ箇所検知",
        "detail": "フレア接続部、熱交Uベンド等のリークチェック。"
      }
    ],
    "resetMethod": "ガス漏れ修理・真空引き冷媒定量充填後、電源リセット。",
    "keywords": [
      "H06",
      "低圧保護",
      "低圧カット",
      "ガス漏れ",
      "ガス欠"
    ]
  },
  {
    "id": "toshiba-l03",
    "code": "L03",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内ユニット親機重複設定",
    "urgency": "medium",
    "description": "1つのグループ制御系統に「親機」設定の室内機が2台以上存在します。",
    "possibleCauses": [
      "グループ配線の短絡・別グループ接続",
      "DN設定（親/子設定）ミス"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "DN14等のグループ設定確認",
        "detail": "親機は1台のみに設定し、自動アドレス/グループを再設定。"
      }
    ],
    "resetMethod": "設定変更後、リセット。",
    "keywords": [
      "L03",
      "親機重複",
      "グループ制御",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l04",
    "code": "L04",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外系統アドレス重複設定",
    "urgency": "medium",
    "description": "複数の冷媒系統が集中線等でつながっている状態で、室外系統アドレスが重複しています。",
    "possibleCauses": [
      "DN12等の冷媒系統アドレス設定が他系統と同じ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "系統アドレス重複解除",
        "detail": "各冷媒系統の親機へ個別の系統番号を設定。"
      }
    ],
    "resetMethod": "設定修正後、電源リセット。",
    "keywords": [
      "L04",
      "系統アドレス",
      "重複",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l07",
    "code": "L07",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "個別室内ユニットにグループ配線接続",
    "urgency": "medium",
    "description": "個別機に設定された室内機にグループ用の渡り線が接続されています。",
    "possibleCauses": [
      "グループ/個別設定とリモコン渡り配線が不一致"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "配線とグループ設定確認",
        "detail": "渡り線の見直しまたは自動グループ再認識を実行。"
      }
    ],
    "resetMethod": "修正後、リセット。",
    "keywords": [
      "L07",
      "グループ配線",
      "個別機",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l08",
    "code": "L08",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内グループ・アドレス未設定",
    "urgency": "medium",
    "description": "室内機の冷媒系統・号機・グループアドレスがまだ設定されていません。",
    "possibleCauses": [
      "新品基板交換後のアドレス登録忘れ",
      "初期アドレス自動取得未完了"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコンからアドレス設定（DN12〜14）",
        "detail": "サービス手順に従い系統・室内・グループアドレスを書き込み。"
      }
    ],
    "resetMethod": "アドレス確定後、自動復帰。",
    "keywords": [
      "L08",
      "アドレス未設定",
      "基板交換",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l09",
    "code": "L09",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内ユニット能力未設定",
    "urgency": "medium",
    "description": "室内サービス基板に交換した際など、室内機の容量コード（DN 11）が未設定です。",
    "possibleCauses": [
      "室内基板交換後のDNコード11（室内容量）入力忘れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "DNコード11の設定",
        "detail": "有線リモコンのDN設定機能より、機種能力に合ったDN11値を書き込み。"
      }
    ],
    "resetMethod": "能力書き込み後、電源リセット。",
    "keywords": [
      "L09",
      "能力未設定",
      "DN11",
      "基板交換",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l10",
    "code": "L10",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外ユニット能力未設定",
    "urgency": "medium",
    "description": "室外機サービス基板を交換した後、室外機の容量（馬力）設定が行われていません。",
    "possibleCauses": [
      "室外基板交換後のEEPROM移植・SW設定忘れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機型式設定・EEPROM確認",
        "detail": "旧基板からEEPROMや容量設定プラグを移植・設定。"
      }
    ],
    "resetMethod": "設定後、電源再投入。",
    "keywords": [
      "L10",
      "能力未設定",
      "室外基板",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l20",
    "code": "L20",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "通信・その他",
    "title": "集中管理アドレス重複 / LAN通信異常",
    "urgency": "medium",
    "description": "集中コントローラ（AI-NET / TCB）ライン上の集中管理アドレスが重複しているか、LAN通信異常です。",
    "possibleCauses": [
      "集中管理アドレス（DN 03）重複",
      "集中通信線のノイズ・断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "DN03集中アドレス点検",
        "detail": "各室内機の集中アドレス番号が重複していないか確認。"
      }
    ],
    "resetMethod": "設定修正後、電源リセット。",
    "keywords": [
      "L20",
      "集中アドレス",
      "LAN通信",
      "DN03",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l29",
    "code": "L29",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外IPDU台数異常 / 他室外基板異常",
    "urgency": "high",
    "description": "室外機内部に搭載されたIPDU（インバータ基板）の認識台数が機種仕様と異なる、または別IPDUの異常です。",
    "possibleCauses": [
      "複数IPDU搭載機での1枚故障・電源断",
      "基板間通信コネクタ外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "各IPDUの通電と接続点検",
        "detail": "電装箱内のすべてのIPDU基板へのAC/DC給電とハーネスを確認。"
      }
    ],
    "resetMethod": "修理後、電源リセット。",
    "keywords": [
      "L29",
      "IPDU台数",
      "室外基板",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l30",
    "code": "L30",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内外部異常入力作動（インターロック停止）",
    "urgency": "high",
    "description": "室内機の外部異常入力端子（CN80等）に接続された外部監視装置（防災・排水・排気盤）から停止信号を受信しました。",
    "possibleCauses": [
      "建物連動の防災信号・換気盤トリップ",
      "外部ドレンアップメカの満水異常接点作動",
      "設定不要端子のオープン誤認識"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "外部接続機器と端子入力確認",
        "detail": "室内基板外部入力端子の状態と連動設備の警報有無を確認。"
      }
    ],
    "resetMethod": "外部異常解除後、リモコン運転/停止リセット。",
    "keywords": [
      "L30",
      "外部異常",
      "インターロック",
      "CN80",
      "東芝"
    ]
  },
  {
    "id": "toshiba-l31",
    "code": "L31",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "拡張I/C異常 / 電源相順（逆相）異常",
    "urgency": "high",
    "description": "拡張インターフェース異常、または三相電源の逆相・欠相を検知しました。",
    "possibleCauses": [
      "三相200V電源の相順間違い（逆相）",
      "インターフェース基板の不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "三相電源R・S・T相確認",
        "detail": "相順チェッカー（検相器）で正相か測定し、逆相なら2本入れ替え。"
      }
    ],
    "resetMethod": "電源修正後、再投入。",
    "keywords": [
      "L31",
      "逆相",
      "相順",
      "拡張IC",
      "東芝"
    ]
  },
  {
    "id": "toshiba-p01",
    "code": "P01",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内ファンモータ異常",
    "urgency": "high",
    "description": "室内ファンモータの過電流保護、またはモータロックを検知しました。",
    "possibleCauses": [
      "ファンへの異物噛み込み",
      "モータベアリング固着",
      "基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの手回し確認",
        "detail": "スムーズに回るか確認。"
      }
    ],
    "resetMethod": "モータ交換後、電源リセット。",
    "keywords": [
      "P01",
      "室内ファン",
      "モータロック"
    ]
  },
  {
    "id": "toshiba-p03",
    "code": "P03",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "吐出温度異常（TD1過昇）",
    "urgency": "high",
    "description": "圧縮機吐出管温度（TD1）が異常上昇（約115℃以上）したため保護停止しました。",
    "possibleCauses": [
      "冷媒ガス不足・ガス漏れ",
      "電子膨張弁詰まり"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ガス圧測定",
        "detail": "マニホールドで低圧測定。"
      }
    ],
    "resetMethod": "ガス補充後、電源リセット。",
    "keywords": [
      "P03",
      "吐出過昇",
      "TD1",
      "ガス欠"
    ]
  },
  {
    "id": "toshiba-p04",
    "code": "P04",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "高圧スイッチ作動（高圧圧力過昇）",
    "urgency": "high",
    "description": "高圧圧力スイッチ（約4.15MPa）が作動し保護停止しました。",
    "possibleCauses": [
      "室外フィン目詰まり",
      "室外ファン停止",
      "閉鎖弁全閉",
      "冷媒過充填"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィン清掃とバルブ確認",
        "detail": "室外フィン水洗い、弁全開確認。"
      }
    ],
    "resetMethod": "高圧低下後、電源リセット。",
    "keywords": [
      "P04",
      "高圧スイッチ",
      "高圧異常",
      "熱交目詰まり"
    ]
  },
  {
    "id": "toshiba-p05",
    "code": "P05",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "電源逆相・欠相異常",
    "urgency": "high",
    "description": "三相電源の相順間違い（逆相）または1相抜け（欠相）を検知しました。",
    "possibleCauses": [
      "電源相順間違い",
      "ブレーカー欠相"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "検相器確認",
        "detail": "相回転確認と配線入替。"
      }
    ],
    "resetMethod": "配線修正後、電源投入。",
    "keywords": [
      "P05",
      "逆相",
      "欠相"
    ]
  },
  {
    "id": "toshiba-p07",
    "code": "P07",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "ヒートシンク過熱異常（IPDU温度上昇）",
    "urgency": "high",
    "description": "室外機インバータ基板（IPDU）の冷却ヒートシンクが規定温度を超えて過熱したため保護停止しました。",
    "possibleCauses": [
      "電装冷却用ダクトの汚れ・詰まり",
      "室外ファンモータ不良",
      "高温環境での過負荷運転"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷却風路とファン点検",
        "detail": "ヒートシンクへのゴミ詰まり清掃と室外ファン回転を確認。"
      }
    ],
    "resetMethod": "冷却後、電源リセット。",
    "keywords": [
      "P07",
      "ヒートシンク",
      "放熱板",
      "IPDU",
      "過熱",
      "東芝"
    ]
  },
  {
    "id": "toshiba-p10",
    "code": "P10",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "ドレン水位異常（フロートスイッチ作動）",
    "urgency": "high",
    "description": "ドレンパン内満水をフロートスイッチが検知し、水漏れ防止停止しました。",
    "possibleCauses": [
      "ドレンポンプ故障",
      "配管スライム詰まり",
      "フロート固着"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "水位確認と排水",
        "detail": "ドレンパンの水位確認と排水。"
      },
      {
        "step": 2,
        "title": "配管吸引清掃",
        "detail": "バキューム清掃と通水テスト。"
      }
    ],
    "resetMethod": "排水後、電源リセット。",
    "keywords": [
      "P10",
      "ドレン水位",
      "フロート",
      "水漏れ",
      "排水詰まり"
    ]
  },
  {
    "id": "toshiba-p12",
    "code": "P12",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "室内ファンモータ異常",
    "urgency": "high",
    "description": "室内DCファンモータの過電流、または回転数フィードバック信号の途絶を検知して停止しました。",
    "possibleCauses": [
      "ファンへの異物接触・軸受けベアリング固着",
      "室内ファンモータ故障",
      "室内機基板のファン駆動回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの回転確認",
        "detail": "手でファンを回して軽く回るか点検。"
      },
      {
        "step": 2,
        "title": "ファンモータ印加電圧確認",
        "detail": "基板〜ファンコネクタ間のDC電圧を点検。"
      }
    ],
    "resetMethod": "モータ交換後、電源リセット。",
    "keywords": [
      "P12",
      "室内ファン",
      "ファン異常",
      "ファンロック"
    ]
  },
  {
    "id": "toshiba-p15",
    "code": "P15",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "ガス漏れ検知（冷媒不足）",
    "urgency": "high",
    "description": "運転中の温度差および負荷条件から冷媒ガス不足を検知しました。",
    "possibleCauses": [
      "フレア部等の冷媒漏れ",
      "閉鎖弁全閉",
      "膨張弁詰まり"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧力測定",
        "detail": "マニホールドゲージでガス圧測定。"
      }
    ],
    "resetMethod": "ガス漏れ修理・冷媒規定充填後、電源リセット。",
    "keywords": [
      "P15",
      "ガス漏れ",
      "冷媒不足",
      "ガス欠"
    ]
  },
  {
    "id": "toshiba-p19",
    "code": "P19",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "四方弁切替異常（冷暖切替不良）",
    "urgency": "medium",
    "description": "冷房/暖房の運転切替指令に対し、室内熱交換器温度の変化が正常に得られず四方弁の切替不良と判断しました。",
    "possibleCauses": [
      "四方弁本体のスライド固着・不良",
      "四方弁電磁コイルの断線・コネクタ抜け",
      "室外機基板の四方弁リレー出力不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "四方弁コイル導通・電圧測定",
        "detail": "暖房運転時にコイルへAC100V/200Vが出力されているか、コイル抵抗（約1kΩ〜2kΩ）があるか確認。"
      }
    ],
    "resetMethod": "コイルまたは弁交換後、電源リセット。",
    "keywords": [
      "P19",
      "四方弁",
      "冷暖切替",
      "暖まらない",
      "冷えない"
    ]
  },
  {
    "id": "toshiba-p20",
    "code": "P20",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "高圧保護動作（高圧カット）",
    "urgency": "high",
    "description": "室外機高圧圧力スイッチが作動（設定値約3.8〜4.15MPa超過）し、冷凍サイクル保護停止しました。",
    "possibleCauses": [
      "室外熱交フィンの極度な目詰まり・ショートサーキット",
      "室外ファンモータ不回転",
      "冷媒過充填・電子膨張弁全閉固着"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外熱交換器フィンの汚れ確認",
        "detail": "背面のアルミフィンが埃で塞がれていないか点検・水洗い清掃。"
      },
      {
        "step": 2,
        "title": "高圧圧力測定",
        "detail": "マニホールドゲージで高圧圧力を測定。"
      }
    ],
    "resetMethod": "放熱改善後、電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "P20",
      "高圧保護",
      "高圧カット",
      "凝縮圧",
      "ショートサーキット"
    ]
  },
  {
    "id": "toshiba-p22",
    "code": "P22",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外ファンモータ異常",
    "urgency": "high",
    "description": "室外ファンモータの過電流、モータロック、またはファン基板異常を検知しました。",
    "possibleCauses": [
      "プロペラ異物挟み込み",
      "モータ内部故障",
      "ファン基板ヒューズ溶断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの手回し確認",
        "detail": "スムーズに回るか確認。"
      }
    ],
    "resetMethod": "モータ交換後、電源リセット。",
    "keywords": [
      "P22",
      "室外ファン",
      "ファンロック",
      "モータ異常"
    ]
  },
  {
    "id": "toshiba-p26",
    "code": "P26",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "室外機インバータIdc動作（瞬時過電流）",
    "urgency": "high",
    "description": "室外機インバータIPDU主回路に瞬間的な過電流が流れ、IPM素子保護のため即座に停止しました。",
    "possibleCauses": [
      "IPDU基板内部のパワートランジスタ（IPM）短絡破損",
      "圧縮機モータ内部ショート・巻線地絡",
      "電源の急峻な瞬時電圧低下・欠相"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機メガ測定",
        "detail": "圧縮機配線を外し、端子-アース間のメガ抵抗（1MΩ以上）を測定。"
      },
      {
        "step": 2,
        "title": "IPDU基板のダイオードチェック",
        "detail": "U/V/W相とP/N端子間の短絡導通をテスター測定。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "P26",
      "Idc",
      "インバータ過電流",
      "IPDU",
      "パワトラ"
    ]
  },
  {
    "id": "toshiba-p29",
    "code": "P29",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室外機",
    "title": "圧縮機位置検出回路系異常（室外機IPDU異常）",
    "urgency": "high",
    "description": "室外機IPDU（インバータ基板）が圧縮機のローター回転位置を正常に検出できず、圧縮機の起動・駆動制御が不能になり保護停止します。",
    "possibleCauses": [
      "圧縮機（コンプレッサー）本体の内部ロック・焼き付き・コイル断線",
      "室外機IPDU基板（インバータ基板）の位置検出回路不良・パワートランジスタ破損",
      "圧縮機接続端子（U, V, W相）のネジ緩み・接触不良・外れ",
      "瞬時電圧低下や外来ノイズによる一時的な誤検出"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセット・再起動確認",
        "detail": "エアコンの元電源（ブレーカー）をOFFにし、約3分待機後に再投入。再発するか確認（一時ノイズであれば復帰する場合あり）。"
      },
      {
        "step": 2,
        "title": "圧縮機U/V/W相の接続点検",
        "detail": "室外機の電源を遮断し、IPDU基板と圧縮機端子台の接続ネジ緩み、端子の焼け焦げ、コネクタ抜けがないか点検。"
      },
      {
        "step": 3,
        "title": "圧縮機の抵抗測定（単体チェック）",
        "detail": "圧縮機端子のU-V、V-W、W-U相間抵抗を測定し不平衡がないか確認。また各端子と大地（アース）間の絶縁抵抗をメガテスターで測定（1MΩ以上必須）。"
      },
      {
        "step": 4,
        "title": "IPDU基板の点検・交換",
        "detail": "圧縮機単体で異常がない場合は、IPDU基板内部の位置検出回路またはスイッチング素子の不良のため、IPDU基板を交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後再投入。再発時は無理な連続通電を中止し点検。",
    "keywords": [
      "P29",
      "位置検出",
      "IPDU",
      "圧縮機",
      "コンプレッサー",
      "インバータ",
      "室外機",
      "ロック",
      "始動不良"
    ]
  },
  {
    "id": "toshiba-p31",
    "code": "P31",
    "maker": "toshiba",
    "makerName": "東芝",
    "unit": "室内機",
    "title": "他の室内ユニット異常（グループ連動停止）",
    "urgency": "medium",
    "description": "同じグループまたは集中管理された別室内機が停止しているため連動保護停止しています。",
    "possibleCauses": [
      "グループ内の親機・子機のいずれかで別エラー（P10等）発生"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "グループ全機確認",
        "detail": "別号機のエラー表示を確認して真の原因を突き止める。"
      }
    ],
    "resetMethod": "元エラー機復旧後、リセット。",
    "keywords": [
      "P31",
      "連動停止",
      "グループ",
      "東芝"
    ]
  },
  {
    "id": "mitsu-4100",
    "code": "4100",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "圧縮機過電流遮断 (CITY MULTI ビルマルチ)",
    "urgency": "high",
    "description": "ビル用マルチ（シティマルチ）において圧縮機の過電流が検知され保護停止しました。",
    "possibleCauses": [
      "圧縮機ロック・液バック起動",
      "閉鎖弁閉止",
      "インバータ基板(INV)・パワーモジュール破損"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機・インバータ点検",
        "detail": "バルブ開状態・電源電圧・圧縮機メガ(1MΩ以上)・IPM短絡チェックを実施。"
      }
    ],
    "resetMethod": "原因修復後、電源リセット。",
    "keywords": [
      "4100",
      "ビルマルチ",
      "CITY MULTI",
      "過電流",
      "圧縮機",
      "三菱"
    ]
  },
  {
    "id": "mitsu-4210",
    "code": "4210",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "インバータ過電流遮断 (CITY MULTI ビルマルチ)",
    "urgency": "high",
    "description": "ビルマルチ室外機のインバータ回路にて異常過電流が検出されました。",
    "possibleCauses": [
      "圧縮機故障",
      "インバータ基板(IPM)破損",
      "高圧上昇・過負荷"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機抵抗とINV基板点検",
        "detail": "圧縮機端子を外し絶縁・巻線抵抗測定後、INV基板単体テスト。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "4210",
      "ビルマルチ",
      "インバータ過電流",
      "IPM",
      "三菱"
    ]
  },
  {
    "id": "mitsu-4220",
    "code": "4220",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "母線電圧異常 / 不足・過電圧 (CITY MULTI)",
    "urgency": "high",
    "description": "ビルマルチ室外インバータ主回路の直流母線電圧が規定範囲を外れました（電圧低下・欠相・過電圧）。",
    "possibleCauses": [
      "一次電源の電圧低下・瞬時停電・欠相",
      "ノイズフィルタ基板・コンバータ部ヒューズ溶断",
      "平滑コンデンサ劣化"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源入力・ヒューズ・母線電圧測定",
        "detail": "三相200V相間バランス、ヒューズ導通を確認。"
      }
    ],
    "resetMethod": "電源復旧・部品交換後、リセット。",
    "keywords": [
      "4220",
      "ビルマルチ",
      "母線電圧",
      "不足電圧",
      "欠相",
      "三菱"
    ]
  },
  {
    "id": "mitsu-4230",
    "code": "4230",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "放熱板温度異常 (CITY MULTI ビルマルチ)",
    "urgency": "high",
    "description": "ビルマルチ室外機のパワーモジュール冷却用放熱板温度が上限を超えました。",
    "possibleCauses": [
      "冷却ファン停止・冷却フィンのホコリ詰まり",
      "外気温異常高",
      "放熱板サーミスタ不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "放熱フィン・ファン点検",
        "detail": "電装箱裏の冷却風路詰まり清掃と冷却ファン動作を確認。"
      }
    ],
    "resetMethod": "冷却後、電源リセット。",
    "keywords": [
      "4230",
      "ビルマルチ",
      "放熱板",
      "過熱",
      "三菱"
    ]
  },
  {
    "id": "mitsu-4250",
    "code": "4250",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "パワーモジュール (IPM) 異常 (CITY MULTI)",
    "urgency": "high",
    "description": "ビルマルチ室外機インバータ内のパワーモジュール（IPM）で自己保護（短絡・制御電源低下等）が働きました。",
    "possibleCauses": [
      "IPM素子破損",
      "圧縮機巻線ショート・地絡",
      "ファンモータ等の過電流影響"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機とIPMダイオードチェック",
        "detail": "圧縮機メガ測定で地絡がなければインバータ基板を交換。"
      }
    ],
    "resetMethod": "基板・圧縮機交換後、電源リセット。",
    "keywords": [
      "4250",
      "ビルマルチ",
      "IPM",
      "パワーモジュール",
      "三菱"
    ]
  },
  {
    "id": "mitsu-5101",
    "code": "5101",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "温度サーミスタ (TH21等) 断線/短絡 (CITY MULTI 5100番台)",
    "urgency": "medium",
    "description": "ビル用マルチ（CITY MULTI）室内または室外の温度サーミスタ（5101〜5110番台）の断線・短絡を検知しました。",
    "possibleCauses": [
      "各吸込・配管・吐出サーミスタの断線/ショート",
      "基板コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "アドレスと該当サーミスタ特定",
        "detail": "末尾2桁（01=吸込/吐出系、02=液管等）に応じたサーミスタ抵抗を点検。"
      }
    ],
    "resetMethod": "センサ交換後、リセット。",
    "keywords": [
      "5101",
      "5100",
      "ビルマルチ",
      "サーミスタ",
      "三菱"
    ]
  },
  {
    "id": "mitsu-6602",
    "code": "6602",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "通信・その他",
    "title": "M-NET通信送信プロセッサ異常（City Multiビルマルチ）",
    "urgency": "high",
    "description": "ビル用マルチ等のM-NET伝送線で送信プロセッサがビジー状態で送信不能です。",
    "possibleCauses": [
      "M-NET線の短絡・地絡・強電誤印加",
      "基板通信LSI故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "伝送線電圧測定",
        "detail": "M1-M2端子間DC電圧（通常DC24〜30V）測定。"
      }
    ],
    "resetMethod": "伝送線修復後、電源リセット。",
    "keywords": [
      "6602",
      "M-NET",
      "伝送異常",
      "City Multi",
      "ビルマルチ",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-6607",
    "code": "6607",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "通信・その他",
    "title": "M-NET無応答（相手機器応答なし・City Multi）",
    "urgency": "high",
    "description": "M-NET通信において指定アドレスの機器から応答がありません。",
    "possibleCauses": [
      "相手側電源OFF",
      "伝送線断線",
      "アドレス設定ミス"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "相手機器電源確認",
        "detail": "通電確認および導通チェック。"
      }
    ],
    "resetMethod": "電源投入・配線復旧後、自動復旧。",
    "keywords": [
      "6607",
      "M-NET",
      "無応答",
      "アドレス",
      "ビルマルチ",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-7100",
    "code": "7100",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "合計能力エラー (CITY MULTI ビルマルチ)",
    "urgency": "high",
    "description": "ビルマルチ室外機に接続されている室内機の合計能力が、許容範囲（通常50〜130%）を超過または不足しています。",
    "possibleCauses": [
      "M-NET伝送線に他系統の室内機が誤接続された",
      "一部室内機の能力設定誤り・過接続"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "接続室内機合計能力計算",
        "detail": "系統内全室内機の容量合計と室外機許容範囲を確認。"
      }
    ],
    "resetMethod": "接続修正後、電源再投入。",
    "keywords": [
      "7100",
      "ビルマルチ",
      "合計能力",
      "容量エラー",
      "三菱"
    ]
  },
  {
    "id": "mitsu-7101",
    "code": "7101",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "能力コード設定エラー (CITY MULTI)",
    "urgency": "medium",
    "description": "基板の能力コード（形名・容量SW）が設定範囲外、または非対応数値になっています。",
    "possibleCauses": [
      "サービス基板交換後の能力SW・ディップSW設定誤り"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "基板ディップスイッチ点検",
        "detail": "機種銘板の容量コードに合わせて基板SWを設定。"
      }
    ],
    "resetMethod": "設定後、電源リセット。",
    "keywords": [
      "7101",
      "ビルマルチ",
      "能力コード",
      "三菱"
    ]
  },
  {
    "id": "mitsu-7102",
    "code": "7102",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "接続台数オーバー / 室内機未接続 (CITY MULTI)",
    "urgency": "high",
    "description": "ビルマルチ室外機に接続されている室内機や分流コントローラ（BC）の台数が規定範囲外です。",
    "possibleCauses": [
      "室内機電源断で0台認識",
      "M-NET渡り誤接続による台数オーバー"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "M-NET接続台数と通電確認",
        "detail": "全室内機・BCコントローラの電源とTB3配線を点検。"
      }
    ],
    "resetMethod": "接続・電源修正後、再投入。",
    "keywords": [
      "7102",
      "ビルマルチ",
      "接続台数",
      "未接続",
      "三菱"
    ]
  },
  {
    "id": "mitsu-7105",
    "code": "7105",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "アドレス設定エラー (CITY MULTI ビルマルチ)",
    "urgency": "medium",
    "description": "室内機・室外機・リモコンのM-NETアドレス番号設定が規定範囲外または重複しています。",
    "possibleCauses": [
      "ロータリースイッチ（10の位/1の位）の00ままや範囲外設定"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "アドレススイッチ確認",
        "detail": "室内機(01〜50)、室外機(51〜100)、BC等の各範囲内へ正しく設定。"
      }
    ],
    "resetMethod": "アドレス修正後、電源再投入。",
    "keywords": [
      "7105",
      "ビルマルチ",
      "アドレス",
      "M-NET",
      "三菱"
    ]
  },
  {
    "id": "mitsu-7130",
    "code": "7130",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "機種組合せエラー (CITY MULTI ビルマルチ)",
    "urgency": "high",
    "description": "異なるシリーズ・冷媒種・非対応の室内ユニットやBCコントローラが組み合わされています。",
    "possibleCauses": [
      "R22用旧機種や非対応室内機の混在接続",
      "基板モデルSW誤設定"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "システム構成機器一覧確認",
        "detail": "系統内の室内外機種が正規の組合せ対応表に合致するか確認。"
      }
    ],
    "resetMethod": "適合構成修正後、再投入。",
    "keywords": [
      "7130",
      "ビルマルチ",
      "組合せ",
      "システム不一致",
      "三菱"
    ]
  },
  {
    "id": "mitsu-e0",
    "code": "E0",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "リモコン",
    "title": "リモコン通信・受信異常 (Mr.SLIM)",
    "urgency": "high",
    "description": "リモコンが室内機からの通信を受信できない状態です。",
    "possibleCauses": [
      "リモコン配線（1-2番線）の断線・緩み",
      "室内機の電源ブレーカーOFF",
      "リモコン主従設定ミス"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室内機電源とリモコン線電圧確認",
        "detail": "端子1-2間にDC12V〜15Vの電源が来ているかテスター測定。"
      }
    ],
    "resetMethod": "配線・電源復旧後、自動復帰。",
    "keywords": [
      "E0",
      "リモコン通信",
      "受信異常",
      "三菱"
    ]
  },
  {
    "id": "mitsu-heavy-e1",
    "code": "E1",
    "maker": "mitsubishi",
    "makerName": "三菱重工",
    "unit": "リモコン",
    "title": "リモコン通信異常（セゾンエアコン・重工）",
    "urgency": "high",
    "description": "三菱重工セゾンエアコンにおいてリモコンとの通信が途絶しました。",
    "possibleCauses": [
      "リモコン線断線",
      "リモコン基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコン線導通確認",
        "detail": "端子の接触と断線チェック。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "E1",
      "リモコン通信",
      "三菱重工",
      "セゾン"
    ],
    "sourceName": "三菱重工サーマルシステムズ 公式エラーコード表",
    "sourceUrl": "https://www.mhi-mth.co.jp/support/errorcode/business-01/"
  },
  {
    "id": "mitsu-e3",
    "code": "E3",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "リモコン",
    "title": "リモコン通信・送信異常 (Mr.SLIM)",
    "urgency": "high",
    "description": "リモコン側から室内機への信号送信ができない、または信号衝突を検知しました。",
    "possibleCauses": [
      "リモコン配線のショート・ノイズ干渉",
      "2リモコン時の親/従設定重複",
      "リモコン故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコン配線・設定確認",
        "detail": "2リモコン時は片方を従リモコンに設定変更。"
      }
    ],
    "resetMethod": "修復後、電源リセット。",
    "keywords": [
      "E3",
      "リモコン",
      "送信異常",
      "三菱"
    ]
  },
  {
    "id": "mitsu-heavy-e39",
    "code": "E39",
    "maker": "mitsubishi",
    "makerName": "三菱重工",
    "unit": "室外機",
    "title": "吐出温度センサ断線（重工セゾン）",
    "urgency": "high",
    "description": "三菱重工セゾンエアコンにおいて圧縮機吐出管温度センサの断線・異常を検知しました。",
    "possibleCauses": [
      "吐出温度センサ（サーミスタ）の断線・特性不良",
      "センサコネクタ抜け・接触不良",
      "室外制御基板の検出回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "センサ配線・コネクタ確認",
        "detail": "室外機基板側の吐出温度センサコネクタ接続および断線の有無を確認。"
      },
      {
        "step": 2,
        "title": "サーミスタ抵抗値測定",
        "detail": "テスターでセンサ単体の抵抗値（kΩ）を測定し断線・ショートを判定。"
      }
    ],
    "resetMethod": "センサ交換・配線修正後、電源リセット。",
    "keywords": [
      "E39",
      "吐出温度センサ",
      "断線",
      "三菱重工",
      "セゾン"
    ],
    "sourceName": "三菱重工サーマルシステムズ 公式エラーコード表",
    "sourceUrl": "https://www.mhi-mth.co.jp/support/errorcode/business-01/"
  },
  {
    "id": "mitsu-e4",
    "code": "E4",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "室内機側リモコン信号受信異常 (Mr.SLIM)",
    "urgency": "high",
    "description": "室内機側がリモコンからの信号を受信できない状態です。",
    "possibleCauses": [
      "リモコン線の外れ・接触不良",
      "室内機側リモコン受光/通信基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室内機端子台確認",
        "detail": "リモコン線の締め付けと他配線接触がないか確認。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "E4",
      "リモコン",
      "室内機受信",
      "三菱"
    ]
  },
  {
    "id": "mitsu-heavy-e5",
    "code": "E5",
    "maker": "mitsubishi",
    "makerName": "三菱重工",
    "unit": "通信・その他",
    "title": "室内室外間通信異常（シリアルエラー・重工セゾン）",
    "urgency": "high",
    "description": "三菱重工セゾンエアコンにおいて室内機と室外機間の通信が成立しません。",
    "possibleCauses": [
      "内外渡り線の断線・誤配線",
      "室外電源OFF"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "渡り線接続確認",
        "detail": "端子台配線確認。"
      }
    ],
    "resetMethod": "配線修正後、電源リセット。",
    "keywords": [
      "E5",
      "内外通信",
      "三菱重工",
      "セゾン"
    ],
    "sourceName": "三菱重工サーマルシステムズ 公式エラーコード表",
    "sourceUrl": "https://www.mhi-mth.co.jp/support/errorcode/business-01/"
  },
  {
    "id": "mitsu-e6",
    "code": "E6",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "通信・その他",
    "title": "室内/室外通信異常（室内機受信不良・Mr.SLIM）",
    "urgency": "high",
    "description": "室内機が室外機からの通信信号を受信できません。",
    "possibleCauses": [
      "渡り線S1-S2-S3の誤配線・断線",
      "室外機電源遮断",
      "基板通信回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機電源確認",
        "detail": "室外機ブレーカーの投入確認。"
      },
      {
        "step": 2,
        "title": "端子台確認",
        "detail": "S1-S2-S3の端子接続とS2-S3間DC電圧測定。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "E6",
      "通信異常",
      "S1-S2-S3",
      "渡り線",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-e7",
    "code": "E7",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "室内外通信・送信異常 (Mr.SLIM)",
    "urgency": "high",
    "description": "室内機または室外機の通信送信回路で通信不良を検知しました。",
    "possibleCauses": [
      "内外接続線（S1・S2・S3）の断線・極性間違い",
      "ノイズ干渉",
      "室内または室外基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "S1・S2・S3配線・電圧測定",
        "detail": "S1-S2間AC200V、S2-S3間DC12〜24Vパルス変動があるか確認。"
      }
    ],
    "resetMethod": "配線是正後、電源再投入。",
    "keywords": [
      "E7",
      "内外通信",
      "S1S2S3",
      "送信異常",
      "三菱"
    ]
  },
  {
    "id": "mitsu-e8",
    "code": "E8",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "室外機側 内外通信受信異常 (Mr.SLIM)",
    "urgency": "high",
    "description": "室外機が室内機からのシリアル通信信号を受信できません。",
    "possibleCauses": [
      "内外接続線S3の断線・誤配線",
      "室内機側のブレーカー断・基板故障",
      "室外基板受信回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "S2-S3電圧・配線点検",
        "detail": "室外端子台のS2-S3間に室内機からの通信信号電圧が届いているか確認。"
      }
    ],
    "resetMethod": "配線修正後、電源リセット。",
    "keywords": [
      "E8",
      "内外通信",
      "S3",
      "受信異常",
      "三菱"
    ]
  },
  {
    "id": "mitsu-heavy-e9",
    "code": "E9",
    "maker": "mitsubishi",
    "makerName": "三菱重工",
    "unit": "室内機",
    "title": "ドレン水位異常（フロートSW作動・重工セゾン）",
    "urgency": "high",
    "description": "三菱重工セゾンエアコンにおいてドレン水位上昇によりフロートSWが作動しました。",
    "possibleCauses": [
      "ドレンポンプ故障",
      "配管スライム詰まり",
      "フロート固着"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ドレンパン確認",
        "detail": "手動排水および通水バキューム清掃。"
      }
    ],
    "resetMethod": "排水後、電源リセット。",
    "keywords": [
      "E9",
      "ドレン",
      "水位",
      "三菱重工",
      "セゾン",
      "フロート"
    ],
    "sourceName": "三菱重工サーマルシステムズ 公式エラーコード表",
    "sourceUrl": "https://www.mhi-mth.co.jp/support/errorcode/business-01/"
  },
  {
    "id": "mitsu-ea",
    "code": "EA",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "内外接続誤配線・室内ユニット台数オーバー",
    "urgency": "high",
    "description": "室内機と室外機を結ぶ伝送線の接続台数が許容数を超過、または内外配線が誤接続されています。",
    "possibleCauses": [
      "室内機の接続台数オーバー（規定台数超過）",
      "系統が異なる室外機伝送線との混触・クロス配線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "伝送配線ルート確認",
        "detail": "室外機と室内機の冷媒系統と伝送線系統が一致しているか点検。"
      }
    ],
    "resetMethod": "配線修正後、電源リセット。",
    "keywords": [
      "EA",
      "誤配線",
      "台数オーバー",
      "伝送線",
      "系統違い"
    ]
  },
  {
    "id": "mitsu-ec",
    "code": "EC",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "立ち上げ時間オーバー（初期通信未確立）",
    "urgency": "high",
    "description": "電源投入後のシステム立ち上げチェックが制限時間内に完了しませんでした。",
    "possibleCauses": [
      "内外連絡線の接触不良・コネクタ抜け",
      "一部ユニットの電源未投入"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源と伝送線確認",
        "detail": "室内外すべてに給電されているか、連絡線抜けがないか点検。"
      }
    ],
    "resetMethod": "原因是正後、電源ブレーカー再投入。",
    "keywords": [
      "EC",
      "立ち上げオーバー",
      "通信未確立",
      "三菱"
    ]
  },
  {
    "id": "mitsu-ee",
    "code": "EE",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "室内機・室外機 組み合わせ異常",
    "urgency": "high",
    "description": "互換性のない室内機と室外機のシリーズが接続されています。",
    "possibleCauses": [
      "対応機種外の室内機・室外機組合せ",
      "能力・シリーズ設定スイッチ不整合"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "銘板型番・能力整合性確認",
        "detail": "室内・室外の型番と対応組合せ表を照合。"
      }
    ],
    "resetMethod": "適合機種・設定変更後、再投入。",
    "keywords": [
      "EE",
      "組合せ異常",
      "機種違い",
      "三菱"
    ]
  },
  {
    "id": "mitsu-ef",
    "code": "EF",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "通信・その他",
    "title": "未定義エラー / M-NETシステム通信異常",
    "urgency": "medium",
    "description": "集中管理システム・古いM-NET機器との間で想定外の異常コードまたは通信エラーが返されました。",
    "possibleCauses": [
      "新旧世代リモコンと本体間の互換性不一致",
      "M-NET伝送エラー"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "M-NET・リモコン接続機種確認",
        "detail": "システム全体の接続構成と集中コントローラエラーを確認。"
      }
    ],
    "resetMethod": "電源再投入・適合確認。",
    "keywords": [
      "EF",
      "未定義エラー",
      "M-NET",
      "三菱"
    ]
  },
  {
    "id": "mitsu-eb",
    "code": "Eb",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "システム",
    "title": "内外接続誤配線（テレコ配線・外れ）",
    "urgency": "high",
    "description": "室内外接続線の極性違い（テレコ）、端子台のA/B線逆接続、または端子外れを検知しました。",
    "possibleCauses": [
      "端子台（S1, S2, S3またはA, B）の結線間違い",
      "渡り線の芯線折れ・接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "端子台の番号確認",
        "detail": "室内側と室外側の端子番号が1対1で正しく一致しているか確認。"
      }
    ],
    "resetMethod": "結線修正後、電源ブレーカー再投入。",
    "keywords": [
      "Eb",
      "テレコ",
      "誤配線",
      "端子逆",
      "接続不良"
    ]
  },
  {
    "id": "mitsu-ed",
    "code": "Ed",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "通信・その他",
    "title": "シリアル通信・M-NETアダプタ間通信異常",
    "urgency": "medium",
    "description": "室内外基板とM-NET変換アダプタ間、またはシリアルラインでの通信エラーです。",
    "possibleCauses": [
      "M-NETアダプタ接続ハーネスの抜け・断線",
      "集中管理コントローラとの通信途絶"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "M-NETアダプタ配線点検",
        "detail": "オプションM-NET基板・コネクタ接続を確認。"
      }
    ],
    "resetMethod": "配線修復後、電源リセット。",
    "keywords": [
      "Ed",
      "M-NET",
      "シリアル通信",
      "アダプタ",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f1",
    "code": "F1",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "電源逆相検知（三相電源相順誤り）",
    "urgency": "high",
    "description": "三相200V電源の相順が逆相（R-S-Tの入れ替わり）であることを検知して起動を停止しました。",
    "possibleCauses": [
      "元電源端子台（R・S・T）の配線相順逆転"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "三相電源2本入れ替え",
        "detail": "ブレーカー遮断後、室外機電源端子R-S-Tのうち2相を入れ替える（正相にする）。"
      }
    ],
    "resetMethod": "相順修正後、電源投入。",
    "keywords": [
      "F1",
      "逆相",
      "相順",
      "三相電源",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f2",
    "code": "F2",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "電源欠相検知（L3/T相欠相）",
    "urgency": "high",
    "description": "三相200V電源のうち1相が供給されていない（欠相）状態を検知しました。",
    "possibleCauses": [
      "ブレーカー1相不良・接触不良・端子ネジ緩み",
      "動力電線の1線断線",
      "室外機電源基板のヒューズ溶断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "R-S / S-T / T-R間電圧測定",
        "detail": "すべての相間が200V前後あるかテスターで測定。"
      }
    ],
    "resetMethod": "電源修復後、再投入。",
    "keywords": [
      "F2",
      "欠相",
      "端子緩み",
      "電源異常",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f3",
    "code": "F3",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "低圧開閉器 (63L) コネクタオープン・異常",
    "urgency": "high",
    "description": "室外機低圧圧力スイッチ（63L）が開放（断線、または低圧異常低下作動）しています。",
    "possibleCauses": [
      "冷媒ガス全抜けによる63L動作",
      "63Lスイッチの基板コネクタ抜け・断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "63Lコネクタとガス圧点検",
        "detail": "コネクタ接続確認と低圧ゲージ圧力測定。"
      }
    ],
    "resetMethod": "ガス補充またはコネクタ修復後、リセット。",
    "keywords": [
      "F3",
      "63L",
      "低圧スイッチ",
      "コネクタオープン",
      "ガス欠",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f4",
    "code": "F4",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "圧縮機インナーサーモ (49C) コネクタオープン",
    "urgency": "high",
    "description": "圧縮機内部保護サーモ（49C）が開路状態、または配線コネクタが抜けています。",
    "possibleCauses": [
      "圧縮機過熱による49Cトリップ（ガス欠・過負荷）",
      "49Cリード線断線・コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "49C導通・コネクタ点検",
        "detail": "圧縮機が冷えた状態で49Cコネクタの導通があるか確認。"
      }
    ],
    "resetMethod": "冷却または修理後、電源リセット。",
    "keywords": [
      "F4",
      "49C",
      "インナーサーモ",
      "コネクタオープン",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f5",
    "code": "F5",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "高圧圧力開閉器 (63H) コネクタオープン・作動",
    "urgency": "high",
    "description": "室外機高圧スイッチ（63H）が開路状態、またはコネクタ抜け・断線を検知しました。",
    "possibleCauses": [
      "63Hコネクタの抜け・接触不良",
      "高圧過昇による63H接点遮断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "63H導通とコネクタ確認",
        "detail": "常閉スイッチである63Hの導通有無とコネクタ差し込みを確認。"
      }
    ],
    "resetMethod": "修復後、電源リセット。",
    "keywords": [
      "F5",
      "63H",
      "高圧スイッチ",
      "コネクタオープン",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f6",
    "code": "F6",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "サブ高圧開閉器 (63H2) コネクタオープン",
    "urgency": "high",
    "description": "室外基板の63H2等コネクタの抜けまたは接点オープンを検知しました。",
    "possibleCauses": [
      "63H2コネクタ抜け・断線",
      "圧力開閉器故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コネクタ・導通確認",
        "detail": "該当コネクタの抜け・断線をテスター点検。"
      }
    ],
    "resetMethod": "修復後、電源リセット。",
    "keywords": [
      "F6",
      "63H2",
      "コネクタオープン",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f7",
    "code": "F7",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "逆相検知回路（室外基板）不良",
    "urgency": "high",
    "description": "電源は正常であるにもかかわらず室外制御基板上の逆相検知回路が誤検知・故障しています。",
    "possibleCauses": [
      "室外制御基板の逆相検出フォトカプラ/回路故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源相順確認の上で基板点検",
        "detail": "三相電源が確実に正相・200Vあることを確認し、改善しなければ室外基板交換。"
      }
    ],
    "resetMethod": "室外基板交換後、電源リセット。",
    "keywords": [
      "F7",
      "逆相回路",
      "室外基板",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f8",
    "code": "F8",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "室外基板入力回路不良",
    "urgency": "high",
    "description": "室外機制御基板のアナログ/デジタル保護入力回路にハードウェア異常を検知しました。",
    "possibleCauses": [
      "室外機コントロール基板（P板）故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセット・基板交換",
        "detail": "3分リセット後も即F8が出れば室外制御基板を交換。"
      }
    ],
    "resetMethod": "基板交換後、リセット。",
    "keywords": [
      "F8",
      "入力回路",
      "室外基板",
      "三菱"
    ]
  },
  {
    "id": "mitsu-f9",
    "code": "F9",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "安全スイッチコネクタ2本以上同時オープン",
    "urgency": "high",
    "description": "49C、63H、63Lなど複数の保護スイッチコネクタが同時に開放（断線・抜け）状態です。",
    "possibleCauses": [
      "基板交換時の複数コネクタ差し忘れ",
      "電源ヒューズ断またはケーブル束切断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外基板保護スイッチ系コネクタ一括点検",
        "detail": "各保護コネクタの差し込み漏れ・ヒューズを確認。"
      }
    ],
    "resetMethod": "コネクタ再接続後、電源投入。",
    "keywords": [
      "F9",
      "複数オープン",
      "コネクタ抜け",
      "三菱"
    ]
  },
  {
    "id": "mitsu-fa",
    "code": "FA",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "S相欠相 / 過電流継電器 (51CM) オープン",
    "urgency": "high",
    "description": "S相の電源欠相、または圧縮機用サーマルリレー（51CM）が作動・開放しています。",
    "possibleCauses": [
      "S相欠相",
      "51CMコネクタ抜け・作動"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源相電圧・51CMリセット点検",
        "detail": "各相200V測定および51CMトリップ・コネクタを確認。"
      }
    ],
    "resetMethod": "是正後、電源リセット。",
    "keywords": [
      "FA",
      "欠相",
      "51CM",
      "サーマル",
      "三菱"
    ]
  },
  {
    "id": "mitsu-fb",
    "code": "Fb",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "室内制御基板異常（マイコン・EEPROM異常）",
    "urgency": "high",
    "description": "室内ユニット制御基板のマイコン演算または不揮発メモリ異常を検知しました。",
    "possibleCauses": [
      "室内機プリント基板の故障",
      "外来サージノイズ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセット・室内基板交換",
        "detail": "ブレーカーOFF後3分待って再投入し、復帰しない場合は室内制御基板を交換。"
      }
    ],
    "resetMethod": "電源リセットまたは室内基板交換。",
    "keywords": [
      "Fb",
      "FB",
      "室内基板",
      "マイコン",
      "三菱"
    ]
  },
  {
    "id": "mitsu-p1",
    "code": "P1",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "吸込空気温度センサ (TH1) 異常（Mr.SLIM/霧ヶ峰）",
    "urgency": "medium",
    "description": "室内機吸込空気サーミスタ（TH1）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TH1サーミスタの断線・ショート",
      "コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "25℃で約15kΩを示すか測定。"
      }
    ],
    "resetMethod": "センサ交換後、リモコン運転/停止で復帰。",
    "keywords": [
      "P1",
      "TH1",
      "吸込センサ",
      "室温",
      "サーミスタ",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-p2",
    "code": "P2",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "配管液温センサ (TH2) 異常（Mr.SLIM）",
    "urgency": "medium",
    "description": "室内熱交換器の液管サーミスタ（TH2）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TH2サーミスタ断線・ショート",
      "ホルダー脱落"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "テスターで抵抗測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "P2",
      "TH2",
      "液管センサ",
      "配管温度",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-p3",
    "code": "P3",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "室内配管（サブ/ガス）温度センサ異常",
    "urgency": "medium",
    "description": "室内熱交換器のガス側またはサブサーミスタの断線・短絡を検知しました。",
    "possibleCauses": [
      "サーミスタ断線・ショート",
      "コネクタ外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "基板からコネクタを外して抵抗確認。"
      }
    ],
    "resetMethod": "センサ交換後、リセット。",
    "keywords": [
      "P3",
      "配管センサ",
      "サーミスタ",
      "三菱"
    ]
  },
  {
    "id": "mitsu-p4",
    "code": "P4",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "ドレンセンサ異常 / ドレン水位異常（Mr.SLIM）",
    "urgency": "high",
    "description": "室内機ドレンセンサの作動、またはセンサ自体の断線を検知しました。",
    "possibleCauses": [
      "ドレンパン満水",
      "ドレンポンプ故障",
      "センサ故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ドレン水位点検",
        "detail": "手動排水および配管バキューム清掃。"
      }
    ],
    "resetMethod": "排水後、電源リセット。",
    "keywords": [
      "P4",
      "ドレンセンサ",
      "ドレン水位",
      "水漏れ",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-p5",
    "code": "P5",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "ドレンポンプ過電流 / ドレン満水異常（Mr.SLIM）",
    "urgency": "high",
    "description": "ドレンポンプの動作不良、過電流、または満水保護停止です。",
    "possibleCauses": [
      "ドレンポンプ固着・断線",
      "配管スライム詰まり"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ポンプ通水テスト",
        "detail": "ポンプが回転して排水するか確認。"
      }
    ],
    "resetMethod": "排水・ポンプ交換後、電源リセット。",
    "keywords": [
      "P5",
      "ドレンポンプ",
      "満水",
      "排水異常",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-p6",
    "code": "P6",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "凍結防止 / 過熱保護作動（Mr.SLIM）",
    "urgency": "medium",
    "description": "冷房時の室内熱交凍結保護、または暖房過熱保護が連続作動しました。",
    "possibleCauses": [
      "フィルター目詰まり（風量不足）",
      "ファン回転低下",
      "冷媒不足"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィルター清掃",
        "detail": "フィルター汚れ除去と風量確認。"
      }
    ],
    "resetMethod": "清掃後、電源リセット。",
    "keywords": [
      "P6",
      "凍結防止",
      "過熱保護",
      "風量低下",
      "フィルター詰まり",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-p8",
    "code": "P8",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "配管温度異常（冷媒漏れ・ガス不足・逆相・Mr.SLIM）",
    "urgency": "high",
    "description": "運転開始後一定時間経過しても配管温度が変化せず、冷媒漏れまたは逆相と判定しました。",
    "possibleCauses": [
      "冷媒ガス漏れ・ガス欠",
      "閉鎖弁開け忘れ",
      "電源逆相"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源相順確認",
        "detail": "検相器で正相（R-S-T）か確認。"
      },
      {
        "step": 2,
        "title": "冷媒圧力確認",
        "detail": "ゲージでガス圧測定。"
      }
    ],
    "resetMethod": "逆相修正またはガス補充後、電源リセット。",
    "keywords": [
      "P8",
      "配管温度",
      "ガス漏れ",
      "逆相",
      "冷媒不足",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-p9",
    "code": "P9",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "室内配管温度サーミスタ（TH5二相管）異常",
    "urgency": "medium",
    "description": "室内機熱交換器の二相配管部温度サーミスタ（TH5）の断線または短絡を検知しました。",
    "possibleCauses": [
      "TH5サーミスタの断線・ショート",
      "室内基板コネクタの接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗測定",
        "detail": "25℃で約5kΩを示すかテスター測定。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "P9",
      "TH5",
      "配管サーミスタ",
      "二相管"
    ]
  },
  {
    "id": "mitsu-pa",
    "code": "PA",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "強制圧縮機停止（ドレン漏水検知）",
    "urgency": "high",
    "description": "室内機の漏水検知センサ、またはフロートスイッチが作動し、水漏れ事故防止のため強制停止しました。",
    "possibleCauses": [
      "ドレンパンの満水・オーバーフロー",
      "ドレンポンプ故障・配管勾配不良",
      "漏水センサ電極の短絡・水濡れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ドレンパン確認・排水",
        "detail": "ドレンパンを点検し、溜まっている水をバキューム清掃。"
      }
    ],
    "resetMethod": "水抜き乾燥後、電源リセット。",
    "keywords": [
      "PA",
      "漏水検知",
      "水漏れ",
      "強制停止",
      "ドレン"
    ]
  },
  {
    "id": "mitsu-pb",
    "code": "PB",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室内機",
    "title": "室内ファンモータ異常",
    "urgency": "high",
    "description": "室内ファンモータが回転しない、または回転数が異常低下したことを検知して停止しました。",
    "possibleCauses": [
      "ファンへの異物噛み込み",
      "ファンモータ断線・故障",
      "室内制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの手回し確認",
        "detail": "軽く回転するか点検。"
      }
    ],
    "resetMethod": "モータ交換後、電源リセット。",
    "keywords": [
      "PB",
      "室内ファン",
      "ファンモータ",
      "ファンロック"
    ]
  },
  {
    "id": "mitsu-u1",
    "code": "U1",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "高圧異常（高圧圧力スイッチ作動・Mr.SLIM）",
    "urgency": "high",
    "description": "室外機高圧圧力スイッチ（63H）が作動し、保護停止しました。",
    "possibleCauses": [
      "室外フィン目詰まり",
      "室外ファン停止",
      "閉鎖弁全閉",
      "過充填"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィン洗浄",
        "detail": "室外フィンの高圧洗浄とファン回転確認。"
      }
    ],
    "resetMethod": "高圧低下後、電源リセット。",
    "keywords": [
      "U1",
      "高圧異常",
      "63H",
      "高圧スイッチ",
      "熱交目詰まり",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-u2",
    "code": "U2",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "吐出温度異常 / 過熱度異常（Mr.SLIM）",
    "urgency": "high",
    "description": "圧縮機吐出管温度が異常上昇（約115℃以上）したため保護停止しました。",
    "possibleCauses": [
      "冷媒ガス不足",
      "電子膨張弁（LEV）不良",
      "吐出サーミスタ（TH4）不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "冷媒圧力確認",
        "detail": "低圧圧力測定とガス漏れ探査。"
      }
    ],
    "resetMethod": "ガス補充後、電源リセット。",
    "keywords": [
      "U2",
      "吐出温度",
      "過熱度",
      "TH4",
      "ガス不足",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-u3",
    "code": "U3",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "吐出サーミスタ (TH4)・シェルサーミスタ (TH33) 異常（Mr.SLIM）",
    "urgency": "medium",
    "description": "室外機圧縮機の吐出温度サーミスタ（TH4）またはシェル温度サーミスタ（TH33）の断線（オープン）または短絡（ショート）を検知しました。",
    "possibleCauses": [
      "TH4 / TH33 サーミスタ素子の断線・ショート",
      "室外制御基板コネクタの接触不良・抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "TH4 / TH33 抵抗値測定",
        "detail": "室外基板コネクタを外し、常温(25℃)で約200kΩ〜220kΩ前後の特性を示すか測定。"
      }
    ],
    "resetMethod": "サーミスタ交換後、電源リセット。",
    "keywords": [
      "U3",
      "TH4",
      "TH33",
      "吐出サーミスタ",
      "シェル",
      "三菱"
    ]
  },
  {
    "id": "mitsu-u4",
    "code": "U4",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "室外各種サーミスタ (TH3, TH6, TH7, TH8) 異常（Mr.SLIM）",
    "urgency": "medium",
    "description": "室外機の配管温度（TH3）・二相管（TH6）・外気温（TH7）・放熱板（TH8）のいずれかのサーミスタが断線または短絡しています。",
    "possibleCauses": [
      "TH3 / TH6 / TH7 / TH8 サーミスタの断線・ショート",
      "室外制御基板コネクタ外れ・ピン腐食"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "各サーミスタコネクタ・抵抗点検",
        "detail": "室外基板からTH3/TH6/TH7/TH8のコネクタを外し、順にテスターで断線・ショート有無を測定。"
      }
    ],
    "resetMethod": "不良サーミスタ交換後、電源リセット。",
    "keywords": [
      "U4",
      "TH3",
      "TH6",
      "TH7",
      "TH8",
      "サーミスタ",
      "室外機",
      "三菱"
    ]
  },
  {
    "id": "mitsu-u5",
    "code": "U5",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "放熱板温度異常（ヒートシンク過熱・Mr.SLIM）",
    "urgency": "high",
    "description": "インバータパワーモジュールの放熱板（ヒートシンク）温度が規定上限以上に過熱し、保護停止しました。",
    "possibleCauses": [
      "室外機周辺の吸排気閉塞・ショートサイクル",
      "室外ファンの回転不良・冷却不足",
      "放熱フィンの目詰まり・直射日光による異常高温",
      "放熱板サーミスタ（TH8）の特性不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外ファン・周囲通風確認",
        "detail": "室外ファンが回っているか、電装箱裏側の冷却風路にゴミ詰まりがないか点検。"
      }
    ],
    "resetMethod": "冷却後、電源ブレーカーリセット。",
    "keywords": [
      "U5",
      "放熱板",
      "ヒートシンク",
      "過熱",
      "冷却不良",
      "三菱"
    ]
  },
  {
    "id": "mitsu-u6",
    "code": "U6",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "圧縮機過電流遮断・IPM異常 (Mr.SLIM)",
    "urgency": "high",
    "description": "圧縮機ロック、過負荷、またはインバータパワーモジュール（IPM）の異常電流遮断が働きました。",
    "possibleCauses": [
      "圧縮機ロック・焼き付き・地絡",
      "サービスバルブ閉め忘れ",
      "電源電圧著しい低下",
      "室外パワー基板(IPM)破損"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "バルブ確認・圧縮機メガ測定",
        "detail": "バルブ全開確認後、圧縮機U/V/W抵抗・絶縁抵抗（1MΩ以上）とIPMチェック。"
      }
    ],
    "resetMethod": "不良部品交換後、電源リセット。",
    "keywords": [
      "U6",
      "過電流",
      "IPM",
      "パワーモジュール",
      "圧縮機ロック",
      "三菱"
    ]
  },
  {
    "id": "mitsu-u7",
    "code": "U7",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "低吐出スーパーヒート異常・システム異常",
    "urgency": "high",
    "description": "圧縮機吐出冷媒の過熱度不足（液バック危険状態）または機種コード設定ミスを検知しました。",
    "possibleCauses": [
      "電子膨張弁（LEV）開固着・コネクタ抜け",
      "吐出サーミスタ抜け",
      "冷媒過充填"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "吐出サーミスタ取付・膨張弁確認",
        "detail": "TH4サーミスタが配管から外れていないか、LEVコイルが動作しているか確認。"
      }
    ],
    "resetMethod": "是正後、電源リセット。",
    "keywords": [
      "U7",
      "スーパーヒート",
      "液バック",
      "膨張弁",
      "三菱"
    ]
  },
  {
    "id": "mitsu-u8",
    "code": "U8",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "室外ファンモータ異常（Mr.SLIM）",
    "urgency": "high",
    "description": "室外ファンモータの回転数が検出できない、またはモータロックを検知しました。",
    "possibleCauses": [
      "異物噛み込み",
      "モータ固着・断線",
      "ファンインバータ基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファンの手回し確認",
        "detail": "スムーズに回るか点検。"
      }
    ],
    "resetMethod": "モータ交換後、電源リセット。",
    "keywords": [
      "U8",
      "室外ファン",
      "ファンロック",
      "モータ異常",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-u9",
    "code": "U9",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "室外電源電圧異常・CT異常・コンバータ異常",
    "urgency": "high",
    "description": "電源の過電圧・不足電圧・欠相、または入力電流センサ（CT）・アクティブフィルタ回路異常です。",
    "possibleCauses": [
      "電源電圧の瞬間低下・高騰",
      "電源ブレーカー欠相・緩み",
      "室外インバータ/コンバータ基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "元電源電圧測定",
        "detail": "運転開始時の電源電圧低下（170V以下など）や欠相がないか測定。"
      }
    ],
    "resetMethod": "電源修復または基板交換後、リセット。",
    "keywords": [
      "U9",
      "電圧異常",
      "不足電圧",
      "コンバータ",
      "三菱"
    ]
  },
  {
    "id": "mitsu-ua",
    "code": "UA",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "サーマルリレー (51C) 作動・R相ヒューズ断",
    "urgency": "high",
    "description": "過負荷継電器（51C）が作動したか、室外電源回路のヒューズが溶断しました。",
    "possibleCauses": [
      "圧縮機モータ過負荷・ロック",
      "R相・制御ヒューズ溶断",
      "51C設定不良・故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ヒューズ・51C復帰点検",
        "detail": "ヒューズ導通と51Cトリップ状態、圧縮機絶縁を確認。"
      }
    ],
    "resetMethod": "原因解消後、リセット。",
    "keywords": [
      "UA",
      "51C",
      "サーマル",
      "ヒューズ断",
      "三菱"
    ]
  },
  {
    "id": "mitsu-ue",
    "code": "UE",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "高圧圧力低下異常（冷媒不足・弁閉・Mr.SLIM）",
    "urgency": "high",
    "description": "運転中にもかかわらず高圧圧力が規定値まで上昇しないため停止しました。",
    "possibleCauses": [
      "冷媒ガス漏れ",
      "閉鎖弁全閉",
      "電子膨張弁不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "バルブとガス圧確認",
        "detail": "弁全開確認および圧力測定。"
      }
    ],
    "resetMethod": "ガス補充後、電源リセット。",
    "keywords": [
      "UE",
      "高圧低下",
      "ガス不足",
      "ガス漏れ",
      "三菱電機"
    ]
  },
  {
    "id": "mitsu-uf",
    "code": "UF",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "圧縮機過電流遮断（起動時ロック検知）",
    "urgency": "high",
    "description": "圧縮機起動時にモータ回転数が立ち上がらず、大電流が流れてロック保護遮断しました。",
    "possibleCauses": [
      "圧縮機の内部焼き付き・メカロック",
      "長期停止による液冷媒寝込み",
      "インバータ基板出力欠相"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機単体点検",
        "detail": "U-V-W相間抵抗・絶縁抵抗を測定し、不良なら圧縮機交換。"
      }
    ],
    "resetMethod": "圧縮機交換後、電源リセット。",
    "keywords": [
      "UF",
      "起動ロック",
      "圧縮機ロック",
      "焼き付き"
    ]
  },
  {
    "id": "mitsu-uh",
    "code": "UH",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "電流検出器 (CTB) 異常・圧縮機ロック",
    "urgency": "high",
    "description": "CTB電流検出回路が停止中に電流を誤検出する異常、または圧縮機ロックを検知しました。",
    "possibleCauses": [
      "室外インバータ/制御基板の電流検出異常",
      "圧縮機モータ異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "基板・圧縮機点検",
        "detail": "圧縮機単体が正常なら室外インバータ基板を交換。"
      }
    ],
    "resetMethod": "基板交換後、リセット。",
    "keywords": [
      "UH",
      "電流検出",
      "CTB",
      "三菱"
    ]
  },
  {
    "id": "mitsu-ul",
    "code": "UL",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "低圧圧力異常 (63L作動・冷媒不足)",
    "urgency": "high",
    "description": "冷凍サイクルの低圧側が規定以下に低下し、低圧圧力開閉器（63L）が作動して停止しました。",
    "possibleCauses": [
      "冷媒ガス漏れ・ガス不足",
      "サービスバルブ閉め忘れ",
      "冷媒回路ストレーナ詰まり・膨張弁閉固着"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ガス圧・サービスバルブ確認",
        "detail": "バルブ全開確認後、マニホールドゲージで低圧圧力測定・ガス漏れ調査。"
      }
    ],
    "resetMethod": "リーク修理・冷媒補充後、リセット。",
    "keywords": [
      "UL",
      "63L",
      "低圧異常",
      "ガス不足",
      "ガス漏れ",
      "三菱"
    ]
  },
  {
    "id": "mitsu-up",
    "code": "UP",
    "maker": "mitsubishi",
    "makerName": "三菱電機",
    "unit": "室外機",
    "title": "圧縮機過電流遮断（オーバーカレント）",
    "urgency": "high",
    "description": "圧縮機に過大な電流が流れ、主回路過電流保護（OCR）が動作して停止しました。",
    "possibleCauses": [
      "圧縮機ロック・過負荷",
      "電源電圧の著しい低下",
      "室外インバータパワーモジュール不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源電圧・相間電圧測定",
        "detail": "定格電圧（三相200V）が供給されているか確認。"
      },
      {
        "step": 2,
        "title": "圧縮機抵抗測定",
        "detail": "巻線抵抗・メガを測定。"
      }
    ],
    "resetMethod": "原因解消後、電源リセット。",
    "keywords": [
      "UP",
      "過電流",
      "オーバーカレント",
      "過負荷"
    ]
  },
  {
    "id": "hitachi-01",
    "code": "01",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内保護装置作動（フロートスイッチ・ドレン水位異常）",
    "urgency": "high",
    "description": "室内機ドレンパンの水位が異常上昇し、フロートスイッチ等の室内保護装置が作動して停止しました。",
    "possibleCauses": [
      "ドレン配管のスライム・ゴミ詰まり、逆勾配",
      "ドレンポンプの故障・回転不良",
      "フロートスイッチの接点故障・浮子固着",
      "室内機制御基板の保護検出回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ドレンパン水位確認",
        "detail": "点検口を開けドレンパンが満水になっていないか確認し、水を抜き配管をバキューム清掃。"
      },
      {
        "step": 2,
        "title": "ドレンポンプ・フロート点検",
        "detail": "ポンプ電源電圧とフロートスイッチ導通（通常時導通/満水時開放等）を測定。"
      }
    ],
    "resetMethod": "排水・原因解消後、電源ブレーカーリセット。",
    "keywords": [
      "01",
      "1",
      "ドレン",
      "フロートスイッチ",
      "室内保護",
      "水漏れ",
      "排水",
      "日立"
    ]
  },
  {
    "id": "hitachi-02",
    "code": "02",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外保護装置作動（高圧圧力遮断・保護回路動作）",
    "urgency": "high",
    "description": "室外機の高圧圧力開閉器（63H1）や保護装置が作動し、コンプレッサー保護のため停止しました。",
    "possibleCauses": [
      "室外機熱交換器フィンの目詰まり・ショートサーキット（放熱不良）",
      "冷媒ガスの過剰封入・配管途中の閉塞（サービスバルブ半開）",
      "室外ファンモータの停止・回転不良",
      "高圧スイッチ（63H1）の故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サービスバルブ・ファン・フィン確認",
        "detail": "閉鎖弁全開・ファン回転・アルミフィン汚れ・周囲吸排気閉塞がないか点検。"
      },
      {
        "step": 2,
        "title": "高圧ゲージ・高圧SW導通確認",
        "detail": "高圧圧力を計測し、圧力正常なのに02が出る場合は63H1スイッチ導通確認。"
      }
    ],
    "resetMethod": "高圧原因解消後、電源ブレーカーリセット。",
    "keywords": [
      "02",
      "2",
      "室外保護",
      "高圧カット",
      "高圧スイッチ",
      "放熱不良",
      "日立"
    ]
  },
  {
    "id": "hitachi-03",
    "code": "03",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "室内外ユニット間伝送異常",
    "urgency": "high",
    "description": "室内機と室外機間の通信が一定時間途絶したか、ノイズ・誤配線・電源異常により通信不能になっています。",
    "possibleCauses": [
      "室内外渡り配線（線番誤り・断線・緩み・接触不良）",
      "室外機への電源未供給（室外機ブレーカー落ち・ヒューズ溶断）",
      "三相電源の相順異常（逆相・欠相）",
      "外来電磁ノイズ混入（強電線との並行配管）",
      "室内機または室外機制御基板の通信回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外機電源確認",
        "detail": "室外機の電源ブレーカーがONになっているか、端子台(R,S,T / L,N)に正常電圧がきているかテスターで測定。"
      },
      {
        "step": 2,
        "title": "渡り配線・線番確認",
        "detail": "室内機端子台(1-2-3)と室外機端子台(1-2-3)の接続が一致しているか、渡り線間の通信電圧(DC10V〜24V脈動)を確認。"
      },
      {
        "step": 3,
        "title": "シールド線・アース点検",
        "detail": "通信線のアース接地状態を確認し、ノイズ源となる動力線から離隔されているか点検。"
      }
    ],
    "resetMethod": "配線・電源修正後、室内機・室外機双方のブレーカーを落とし3分後再投入。",
    "keywords": [
      "03",
      "3",
      "通信",
      "伝送",
      "室内外",
      "渡り線",
      "シリアル",
      "日立"
    ]
  },
  {
    "id": "hitachi-04",
    "code": "04",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外インバーター伝送異常",
    "urgency": "high",
    "description": "室外機のメイン制御基板とインバーター制御基板（パワー基板）間の通信異常を検知しました。",
    "possibleCauses": [
      "メイン基板〜インバーター基板間の通信ケーブル接触不良・抜け",
      "インバーター基板の電源ヒューズ断線",
      "インバーター基板または室外メイン制御基板の故障",
      "ノイズフィルター基板の異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "基板間ハーネス接続点検",
        "detail": "室外制御基板とインバーター基板を繋ぐフラットケーブル/コネクタの緩み・半抜けを確認。"
      },
      {
        "step": 2,
        "title": "基板ヒューズ導通点検",
        "detail": "インバーター基板上のガラス管ヒューズが溶断していないかテスターで導通測定。"
      },
      {
        "step": 3,
        "title": "基板交換",
        "detail": "ハーネス接続正常・ヒューズ正常なら、インバーター基板または室外制御基板を交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "04",
      "4",
      "インバーター",
      "伝送",
      "基板間",
      "通信",
      "室外",
      "日立"
    ]
  },
  {
    "id": "hitachi-05",
    "code": "05",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "電源相順異常（逆相・欠相）",
    "urgency": "high",
    "description": "三相200V電源の相順が逆相、または1相が欠相しているため機器保護のために停止しています。",
    "possibleCauses": [
      "主電源配線の逆相接続（R相とT相等の入れ替わり）",
      "電源の1相欠相（ヒューズ断、ブレーカー不良、電線断線）",
      "室外機相検出回路（制御基板）の故障",
      "電源受電電圧の著しい不平衡"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "受電電圧・各相間電圧測定",
        "detail": "室外機主電源端子台(R, S, T)にて、R-S, S-T, T-R間の線間電圧が正常に約200Vあるかテスターで測定（欠相の確認）。"
      },
      {
        "step": 2,
        "title": "相順テスターによる検相",
        "detail": "検相器を用いて正相(R-S-T)か確認。逆相の場合は主電源を遮断し、2線を入れ替えて正相に修正。"
      },
      {
        "step": 3,
        "title": "基板点検",
        "detail": "電源電圧および相順が正常なのに発報する場合は、室外制御基板の相検出部不良のため基板交換。"
      }
    ],
    "resetMethod": "相順・電源修正後、ブレーカーを再投入。",
    "keywords": [
      "05",
      "5",
      "逆相",
      "欠相",
      "電源",
      "相順",
      "三相",
      "200V",
      "日立"
    ]
  },
  {
    "id": "hitachi-06",
    "code": "06",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "インバーター電圧異常（電圧低下・過電圧）",
    "urgency": "high",
    "description": "インバーターの直流母線電圧（DC電圧）が規定値以下に低下、または過昇したことを検知しました。",
    "possibleCauses": [
      "受電電圧の低下（他大型機器起動による瞬時電圧降下、電圧180V以下）",
      "受電電圧の過昇（サージ、240V以上）",
      "瞬時停電（瞬停）",
      "インバーター基板（平滑電解コンデンサ、DC電圧検出回路）不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "受電電圧の監視測定",
        "detail": "圧縮機起動時に電源電圧が急激に180V以下等にドロップしないかテスターで確認。"
      },
      {
        "step": 2,
        "title": "DC母線電圧測定",
        "detail": "インバーター基板の平滑コンデンサ端子間（P-N間）でDC約280V〜330Vの直流電圧が正常に出ているか測定。"
      },
      {
        "step": 3,
        "title": "基板交換",
        "detail": "受電電圧正常でDC電圧検出値が異常ならインバーター基板を交換。"
      }
    ],
    "resetMethod": "電源ブレーカーOFF→3分後ON。",
    "keywords": [
      "06",
      "6",
      "電圧低下",
      "過電圧",
      "インバーター",
      "DC母線",
      "瞬停",
      "日立"
    ]
  },
  {
    "id": "hitachi-07",
    "code": "07",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "吐出ガススーパーヒート低下異常（液バック警報）",
    "urgency": "high",
    "description": "圧縮機吐出ガスの過熱度（スーパーヒート）が異常低下し、液圧縮（液バック）防止のため保護停止しました。",
    "possibleCauses": [
      "冷媒ガスの過剰封入（オーバーチャージ）",
      "電子膨張弁の全開ロック・コネクタ抜け（冷媒過多流入）",
      "室内熱交ファン低下またはフィルター詰まり",
      "吐出温度/高圧センサの特性ズレ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電子膨張弁・コイル確認",
        "detail": "室内外膨張弁コイルのコネクタ抜け、駆動音、コイル抵抗を点検。"
      },
      {
        "step": 2,
        "title": "冷媒量・過熱度測定",
        "detail": "ゲージ圧力と配管温度から過熱度を算出し、ガス過充填なら回収調整。"
      }
    ],
    "resetMethod": "原因解消後、電源ブレーカーリセット。",
    "keywords": [
      "07",
      "7",
      "スーパーヒート低下",
      "液バック",
      "過充填",
      "膨張弁",
      "日立"
    ]
  },
  {
    "id": "hitachi-08",
    "code": "08",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "圧縮機上部温度過昇 / 吐出ガス温度過昇異常",
    "urgency": "high",
    "description": "圧縮機上部（ヘッド）または吐出ガス温度が許容上限を超過して保護停止しました。",
    "possibleCauses": [
      "冷媒ガス漏れ・冷媒不足（ガス欠による過熱運転）",
      "電子膨張弁の全閉ロック・冷媒配管の詰まり",
      "サービスバルブ閉止・ストレーナ閉塞",
      "圧縮機上部サーミスタの特性不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "低圧圧力・過熱度チェック",
        "detail": "マニホールドゲージで低圧低下（ガス欠）や膨張弁閉塞がないか確認。"
      },
      {
        "step": 2,
        "title": "上部サーミスタ抵抗測定",
        "detail": "サーミスタの断線・特性ズレをテスター測定。"
      }
    ],
    "resetMethod": "冷却およびガス不足・詰まり解消後、電源リセット。",
    "keywords": [
      "08",
      "8",
      "圧縮機過熱",
      "吐出温度過昇",
      "ガス欠",
      "冷媒不足",
      "日立"
    ]
  },
  {
    "id": "hitachi-09",
    "code": "09",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外送風機保護装置作動（ファンモータサーモ）",
    "urgency": "high",
    "description": "室外ファンモータ内部の過熱保護装置（インターナルサーモ）が作動、または拘束停止しました。",
    "possibleCauses": [
      "室外プロペラファンへの異物挟み込み・強風逆回転ロック",
      "室外ファンモータのベアリング焼き付き・コイル過熱",
      "モータリード線コネクタの接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "プロペラ手回し点検",
        "detail": "電源OFFでプロペラを手で回し、引っかかりや重い箇所がないか確認。"
      },
      {
        "step": 2,
        "title": "ファンモータ巻線・サーモ導通",
        "detail": "冷却後にインターナルサーモが復帰導通するか、巻線抵抗異常がないか確認。"
      }
    ],
    "resetMethod": "モータ温度低下後（または交換後）、電源リセット。",
    "keywords": [
      "09",
      "9",
      "室外ファン",
      "送風機保護",
      "ファンロック",
      "日立"
    ]
  },
  {
    "id": "hitachi-0a",
    "code": "0A",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外ユニット間伝送異常（マルチ連結異常）",
    "urgency": "high",
    "description": "複数室外機を連結したモジュール・マルチシステム等で、室外機間の連絡通信が途絶えました。",
    "possibleCauses": [
      "室外機間通信線の断線・緩み・誤配線",
      "子室外機の電源OFF",
      "室外制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外間配線と電源点検",
        "detail": "連結する全室外機のブレーカーと渡り通信線を確認。"
      }
    ],
    "resetMethod": "配線・電源回復後、電源リセット。",
    "keywords": [
      "0A",
      "室外間伝送",
      "マルチ",
      "通信",
      "日立"
    ]
  },
  {
    "id": "hitachi-11",
    "code": "11",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内吸込空気温度サーミスタ異常",
    "urgency": "medium",
    "description": "室内ユニットの吸込空気温度サーミスタの特性異常または断線・ショートを検知しました。",
    "possibleCauses": [
      "吸込サーミスタ素子の特性ズレ・故障",
      "サーミスタ配線の断線・コネクタ接触不良",
      "室内機プリント基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "コネクタ導通・抵抗値点検",
        "detail": "吸込サーミスタ単体の抵抗値を測定し、実室温と照合（25℃時：約15kΩ）。"
      },
      {
        "step": 2,
        "title": "サーミスタ交換",
        "detail": "抵抗値特性が外れている場合はサーミスタを交換。"
      }
    ],
    "resetMethod": "部品交換後、リモコン運転操作またはブレーカーリセット。",
    "keywords": [
      "11",
      "吸込温度",
      "室内サーミスタ",
      "日立"
    ]
  },
  {
    "id": "hitachi-12",
    "code": "12",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内吹出空気温度サーミスタ異常",
    "urgency": "medium",
    "description": "室内吹出空気温度サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "吹出温度サーミスタの故障・断線",
      "コネクタ接触不良",
      "室内機基板の入力回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "吹出サーミスタ抵抗値測定",
        "detail": "テスターで吹出サーミスタの抵抗値を測定し、断線・短絡を判定。"
      },
      {
        "step": 2,
        "title": "サーミスタ交換",
        "detail": "異常値ならサーミスタを交換。"
      }
    ],
    "resetMethod": "交換後、リセット操作。",
    "keywords": [
      "12",
      "吹出温度",
      "サーミスタ",
      "室内",
      "日立"
    ]
  },
  {
    "id": "hitachi-13",
    "code": "13",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内熱交換器凍結保護作動",
    "urgency": "medium",
    "description": "冷房または除湿運転時、室内熱交換器温度が0℃以下に低下し、熱交換器の氷結・破損を防ぐために停止しました。",
    "possibleCauses": [
      "室内エアフィルターの極度なホコリ目詰まり（風量不足）",
      "室内ファンモータの低速回転・停止",
      "冷媒ガス不足（蒸発圧力低下による過冷却）",
      "室内凍結保護サーミスタの特性ズレ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "エアフィルター・ファン清掃",
        "detail": "室内機のフィルターおよび熱交換器フィンの汚れ・目詰まりを清掃。"
      },
      {
        "step": 2,
        "title": "冷媒圧時点検",
        "detail": "低圧圧力が過度に低下していないかマニホールドで点検（ガス漏れの有無）。"
      }
    ],
    "resetMethod": "フィルター清掃または氷解凍後、リモコンで再起動。",
    "keywords": [
      "13",
      "凍結保護",
      "氷結",
      "室内熱交",
      "風量不足",
      "日立"
    ]
  },
  {
    "id": "hitachi-14",
    "code": "14",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内配管ガス管サーミスタ異常",
    "urgency": "medium",
    "description": "室内熱交換器のガス管サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "ガス管サーミスタの断線または短絡",
      "配管ホルダーからのサーミスタ脱落",
      "基板コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定とホルダー固定点検",
        "detail": "ガス管サーミスタの抵抗値測定および配管への密着状態を点検。"
      },
      {
        "step": 2,
        "title": "交換",
        "detail": "断線・短絡時はサーミスタ交換。"
      }
    ],
    "resetMethod": "電源再投入。",
    "keywords": [
      "14",
      "ガス管",
      "配管サーミスタ",
      "室内",
      "日立"
    ]
  },
  {
    "id": "hitachi-15",
    "code": "15",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内ファンコントローラ異常（回転検出異常）",
    "urgency": "high",
    "description": "室内DCファンモータ駆動用コントローラまたは回転フィードバック回路に異常が発生しました。",
    "possibleCauses": [
      "ファンコントローラ基板故障",
      "室内ファンモータ故障・ロック"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファン手回しとコネクタ確認",
        "detail": "ファンが軽く回るか、ファン基板配線に緩みがないか点検。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "15",
      "室内ファン",
      "コントローラ",
      "日立"
    ]
  },
  {
    "id": "hitachi-16",
    "code": "16",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内吸入ガス配管サーミスタ異常",
    "urgency": "medium",
    "description": "室内機のガス管（吸入）サーミスタが断線または短絡しています。",
    "possibleCauses": [
      "ガス管サーミスタ断線・ショート",
      "基板コネクタ抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "テスターでサーミスタ抵抗特性を確認。"
      }
    ],
    "resetMethod": "センサ交換後、リセット。",
    "keywords": [
      "16",
      "ガス管",
      "吸入サーミスタ",
      "室内機",
      "日立"
    ]
  },
  {
    "id": "hitachi-17",
    "code": "17",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "リモコン",
    "title": "リモコン内蔵サーミスタ異常",
    "urgency": "low",
    "description": "ワイヤードリモコン内蔵の温度サーミスタの断線・短絡を検知しました（リモコン温度制御選択時）。",
    "possibleCauses": [
      "リモコンサーミスタ故障",
      "リモコン基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "本体吸込センサへ切替・リモコン点検",
        "detail": "制御設定を室内吸込側へ切り替えるかリモコン交換。"
      }
    ],
    "resetMethod": "設定切替/交換後、リセット。",
    "keywords": [
      "17",
      "リモコン",
      "サーミスタ",
      "日立"
    ]
  },
  {
    "id": "hitachi-18",
    "code": "18",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内送風機（ファンモータ）異常",
    "urgency": "high",
    "description": "室内ファンモータの回転異常、過電流、またはロック状態を検知して保護停止しました。",
    "possibleCauses": [
      "ファンモータ焼き付き・異物拘束",
      "コンデンサ不良（AC機）・基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファン手回し・通電確認",
        "detail": "羽根がスムーズに回るか、電源と回転指令が出ているか測定。"
      }
    ],
    "resetMethod": "モータまたは基板交換後、リセット。",
    "keywords": [
      "18",
      "室内ファン",
      "送風機",
      "ロック",
      "日立"
    ]
  },
  {
    "id": "hitachi-19",
    "code": "19",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "室内ファンモータ保護作動・回転数異常",
    "urgency": "high",
    "description": "室内ファンモータがロックしているか、規定回転数に達しない（ファン過電流または回転センサ異常）ため停止しました。",
    "possibleCauses": [
      "ファンモータの焼き付き・ベアリングロック",
      "シロッコファン/プロペラへの異物噛み込み",
      "ファンモータ内部のホールIC（回転センサ）不良",
      "室内機プリント基板のファン駆動回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "手動回転確認",
        "detail": "電源を切り、室内ファンを手で回して軽くスムーズに回るか確認（引っ掛かり・異音の有無）。"
      },
      {
        "step": 2,
        "title": "ファンモータ巻線抵抗測定",
        "detail": "ファンモータコネクタを抜き、相間抵抗値が均一か測定。"
      },
      {
        "step": 3,
        "title": "モータまたは基板交換",
        "detail": "手動回転が重い・巻線異常ならモータ交換。モータ正常で回らないなら室内基板交換。"
      }
    ],
    "resetMethod": "異物除去または部品交換後、電源再投入。",
    "keywords": [
      "19",
      "室内ファン",
      "ファンモータ",
      "回転数",
      "ロック",
      "日立"
    ]
  },
  {
    "id": "hitachi-20",
    "code": "20",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外圧縮機上部サーミスタ異常",
    "urgency": "medium",
    "description": "圧縮機ヘッド（天頂部）に取り付けられた圧縮機上部サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "圧縮機上部サーミスタの断線または短絡",
      "サーミスタ配線の熱劣化",
      "室外制御基板コネクタの接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サーミスタ抵抗値測定",
        "detail": "コネクタを外し、上部サーミスタ単体の抵抗値を測定し、断線(∞Ω)または短絡(0Ω)を確認。"
      },
      {
        "step": 2,
        "title": "交換",
        "detail": "異常値ならサーミスタを交換。"
      }
    ],
    "resetMethod": "交換後、電源再投入。",
    "keywords": [
      "20",
      "圧縮機上部",
      "コンプレッサーサーミスタ",
      "室外",
      "日立"
    ]
  },
  {
    "id": "hitachi-21",
    "code": "21",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外高圧圧力センサ特性異常",
    "urgency": "medium",
    "description": "室外機の高圧圧力センサ特性異常を検知しました。",
    "possibleCauses": [
      "高圧圧力センサ内部不良",
      "コネクタ緩み・接触不良",
      "室外機基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "センサ電圧チェック",
        "detail": "ゲージマニホールドの指針圧力とセンサ出力電圧の相関をチェック。"
      },
      {
        "step": 2,
        "title": "交換",
        "detail": "圧力との不一致時はセンサ交換。"
      }
    ],
    "resetMethod": "電源再投入。",
    "keywords": [
      "21",
      "高圧センサ",
      "圧力センサ",
      "室外",
      "日立"
    ]
  },
  {
    "id": "hitachi-22",
    "code": "22",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外外気温度サーミスタ異常",
    "urgency": "low",
    "description": "室外機の外気温度サーミスタの断線または短絡を検知しました。",
    "possibleCauses": [
      "外気サーミスタの断線または短絡",
      "雨水侵入によるコネクタ腐食・接触不良",
      "室外制御基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "外気サーミスタ抵抗値測定",
        "detail": "室外基板コネクタを外し、外気温と照合して抵抗値を点検（25℃時：約10kΩ〜15kΩ）。"
      },
      {
        "step": 2,
        "title": "交換",
        "detail": "断線・短絡なら外気サーミスタを交換。"
      }
    ],
    "resetMethod": "交換後、リセット。",
    "keywords": [
      "22",
      "外気温",
      "外気サーミスタ",
      "室外",
      "日立"
    ]
  },
  {
    "id": "hitachi-23",
    "code": "23",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "圧縮機温度・室外第2吐出サーミスタ異常",
    "urgency": "medium",
    "description": "室外機圧縮機温度サーミスタ（または第2吐出ガス温度サーミスタ）の断線・短絡を検知しました。",
    "possibleCauses": [
      "圧縮機周辺サーミスタの断線・ショート",
      "室外基板コネクタの緩み・外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "サーミスタ抵抗値測定",
        "detail": "コネクタを外し、周囲温度での抵抗値をテスターで確認。"
      }
    ],
    "resetMethod": "センサ交換後、電源リセット。",
    "keywords": [
      "23",
      "圧縮機サーミスタ",
      "吐出サーミスタ",
      "温度センサ",
      "日立"
    ]
  },
  {
    "id": "hitachi-24",
    "code": "24",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外熱交換器配管液管サーミスタ異常",
    "urgency": "medium",
    "description": "室外熱交換器の液管温度サーミスタ（霜取り・過冷却制御用）の断線または短絡を検知しました。",
    "possibleCauses": [
      "室外熱交サーミスタの断線・ショート",
      "配線被覆の擦れ・断線",
      "コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "抵抗値測定",
        "detail": "テスターでサーミスタ抵抗値を測定（正常時：25℃で約10kΩ〜15kΩ）。"
      },
      {
        "step": 2,
        "title": "交換",
        "detail": "異常値ならサーミスタを交換。"
      }
    ],
    "resetMethod": "交換後、電源再投入。",
    "keywords": [
      "24",
      "熱交サーミスタ",
      "室外液管",
      "霜取り",
      "日立"
    ]
  },
  {
    "id": "hitachi-29",
    "code": "29",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外低圧圧力センサ異常",
    "urgency": "medium",
    "description": "室外機の低圧圧力センサの断線または短絡を検知しました。",
    "possibleCauses": [
      "低圧圧力センサの故障",
      "センサ配線断線・コネクタ外れ",
      "室外基板のセンサ入力回路不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "低圧センサ出力電圧測定",
        "detail": "マニホールドの低圧圧力とセンサ出力DC電圧（DC0.5V〜4.5V）を照合。"
      },
      {
        "step": 2,
        "title": "交換",
        "detail": "電圧固定・出力なしなら低圧センサを交換。"
      }
    ],
    "resetMethod": "交換後、電源再投入。",
    "keywords": [
      "29",
      "低圧センサ",
      "圧力センサ",
      "室外",
      "日立"
    ]
  },
  {
    "id": "hitachi-30",
    "code": "30",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "外部連動・オプション保護装置作動",
    "urgency": "high",
    "description": "オプション装置または外部連動機器からの異常入力信号を受信して停止しました。",
    "possibleCauses": [
      "外部設備のインターロック作動",
      "オプション装置異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "外部入力端子・連動設備点検",
        "detail": "室内外基板へ繋がれている外部接点入力を確認。"
      }
    ],
    "resetMethod": "外部異常解除後、リセット。",
    "keywords": [
      "30",
      "外部連動",
      "保護装置",
      "オプション",
      "日立"
    ]
  },
  {
    "id": "hitachi-31",
    "code": "31",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "室内外機種不一致・能力設定異常",
    "urgency": "high",
    "description": "室内機と室外機の組み合わせが不正であるか、能力設定ディップスイッチの設定誤りを検知しました。",
    "possibleCauses": [
      "室内機と室外機の冷媒種・インバーター仕様不一致",
      "室内機の合計容量が室外機の許容接続容量を超過",
      "基板交換時の能力設定ディップスイッチ（DSW）未設定または設定誤り"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ディップスイッチ設定確認",
        "detail": "室内機および室外機制御基板の能力設定スイッチ（DSW）が、旧基板や機種仕様書通りの位置になっているか確認。"
      },
      {
        "step": 2,
        "title": "接続室内機容量合計確認",
        "detail": "マルチエアコンの場合、接続されている全室内機の馬力合計が室外機許容範囲内か確認。"
      }
    ],
    "resetMethod": "ディップスイッチ設定修正後、電源を必ず一度遮断して再投入。",
    "keywords": [
      "31",
      "機種不一致",
      "能力設定",
      "ディップスイッチ",
      "容量オーバー",
      "日立"
    ]
  },
  {
    "id": "hitachi-32",
    "code": "32",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "他室内ユニット伝送異常・号機設定誤り",
    "urgency": "medium",
    "description": "同一系統内・集中管理系統内の他の室内ユニットにおいて伝送途絶または号機重複を検知しました。",
    "possibleCauses": [
      "他室内機の電源ブレーカー遮断",
      "グループ・系統内での号機アドレス重複",
      "連絡配線の断線・外れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "他号機の通電・設定確認",
        "detail": "同一系統すべての室内機電源とロータリースイッチ号機番号を確認。"
      }
    ],
    "resetMethod": "電源確認・設定修正後、リセット。",
    "keywords": [
      "32",
      "他室内機",
      "伝送異常",
      "号機誤り",
      "日立"
    ]
  },
  {
    "id": "hitachi-33",
    "code": "33",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "オプション機器異常",
    "urgency": "medium",
    "description": "室内機等に接続されたオプションユニット（加湿器、エアフィルタ自動清掃等）で異常が発生しました。",
    "possibleCauses": [
      "オプションユニット故障",
      "オプション接続ハーネス抜け"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "オプションユニット点検",
        "detail": "取り付けられているオプション部品の動作確認。"
      }
    ],
    "resetMethod": "異常解消後、リセット。",
    "keywords": [
      "33",
      "オプション",
      "加湿器",
      "清掃ユニット",
      "日立"
    ]
  },
  {
    "id": "hitachi-34",
    "code": "34",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "GHP クランクパルスセンサ断線 / 回転検知異常",
    "urgency": "high",
    "description": "ガスヒートポンプ（GHP）エアコンにおけるエンジンのクランク角・回転数パルスセンサ異常です。",
    "possibleCauses": [
      "クランクパルスセンサ断線・コネクタ抜け",
      "エンジン起動不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "センサ配線とエンジン状態確認",
        "detail": "GHPエンジン部のパルスセンサ接続を点検。"
      }
    ],
    "resetMethod": "センサ修理後、リセット。",
    "keywords": [
      "34",
      "GHP",
      "クランク",
      "パルスセンサ",
      "日立"
    ]
  },
  {
    "id": "hitachi-35",
    "code": "35",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "室内ユニットアドレス重複設定異常",
    "urgency": "high",
    "description": "同一冷媒系統内の複数の室内ユニットで、同じ室内ユニットアドレスが設定されています。",
    "possibleCauses": [
      "室内機基板の冷媒系統/号機設定ロータリースイッチ(RSW/DSW)の重複",
      "試運転時・増設時のアドレス設定誤り"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "各室内機のアドレススイッチ確認",
        "detail": "同一冷媒配管系統に接続されている全室内機の制御基板ロータリースイッチ(RSW1, DSW)を確認し、番号の重複を解消（0〜15等）。"
      }
    ],
    "resetMethod": "アドレス修正後、全室内外機のブレーカーを落として再投入。",
    "keywords": [
      "35",
      "アドレス重複",
      "ロータリースイッチ",
      "RSW",
      "日立"
    ]
  },
  {
    "id": "hitachi-36",
    "code": "36",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "室内外ユニット組合せ誤り（R22/新冷媒混在等）",
    "urgency": "high",
    "description": "対応していない室内機と室外機の組合せ（冷媒規格違いや非互換シリーズ）を検知しました。",
    "possibleCauses": [
      "R22旧機とR410A/R32機の誤接続",
      "非対応シリーズ間の接続"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室内外型番と冷媒種照合",
        "detail": "メーカー対応表で接続可能な組合せか確認。"
      }
    ],
    "resetMethod": "正規組合せへ変更後、投入。",
    "keywords": [
      "36",
      "組合せ誤り",
      "R22",
      "機種違い",
      "日立"
    ]
  },
  {
    "id": "hitachi-38",
    "code": "38",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外機保護検出基板異常",
    "urgency": "high",
    "description": "室外機の保護検出回路または制御基板自身のハードウェア異常を検知しました。",
    "possibleCauses": [
      "室外機制御基板の演算マイコン・メモリ異常",
      "外来高圧サージ・雷ノイズ混入",
      "基板コネクタ接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセット",
        "detail": "室外機ブレーカーをOFFにし、約3分後に再投入して正常復帰するか確認。"
      },
      {
        "step": 2,
        "title": "基板交換",
        "detail": "電源再投入後も直ちに38が表示される場合は室外制御基板を交換。"
      }
    ],
    "resetMethod": "電源再投入。",
    "keywords": [
      "38",
      "保護基板",
      "室外基板",
      "マイコン",
      "日立"
    ]
  },
  {
    "id": "hitachi-39",
    "code": "39",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外圧縮機過電流遮断異常（瞬時過電流）",
    "urgency": "critical",
    "description": "圧縮機に瞬時大電流（過電流）が流れ、パワートランジスタ（IPM）保護回路が作動して停止しました。",
    "possibleCauses": [
      "圧縮機内部の焼き付き・メカニカルロック",
      "インバーター基板（IPMパワートランジスタ）の短絡破損",
      "圧縮機モータ巻線の絶縁破壊・短絡",
      "冷媒液バック運転による液圧縮"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機絶縁抵抗・巻線抵抗測定",
        "detail": "圧縮機端子(U, V, W)の配線を外し、U-アース間の絶縁抵抗(メガテスター、1MΩ以上)および相間抵抗(各相数Ωで均一)を測定。"
      },
      {
        "step": 2,
        "title": "インバーターIPM導通点検",
        "detail": "インバーター基板のP-U,V,W間およびN-U,V,W間のダイオード導通をテスターで点検し短絡の有無を確認。"
      },
      {
        "step": 3,
        "title": "部品交換",
        "detail": "圧縮機ロックまたは巻線短絡時は圧縮機交換。IPM短絡時はインバーター基板を交換。"
      }
    ],
    "resetMethod": "原因部品交換後、リセット。",
    "keywords": [
      "39",
      "過電流",
      "圧縮機ロック",
      "IPM",
      "インバーター",
      "日立"
    ]
  },
  {
    "id": "hitachi-41",
    "code": "41",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "高圧圧力過昇異常（高圧カット作動）",
    "urgency": "critical",
    "description": "冷凍サイクルの高圧圧力が規定値（約4.15MPa）を超過し、高圧圧力スイッチが作動しました。",
    "possibleCauses": [
      "室外機熱交換器の極度な目詰まり・汚れ（ホコリ、落葉、ゴミ）",
      "室外ファンモータ停止・ファン破損・強風逆回転",
      "冷媒の過充填（チャージオーバー）",
      "室外機周囲のショートサーキット（風の跳ね返り）",
      "高圧圧力スイッチ自体の接点不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "室外熱交換器とファンの点検",
        "detail": "室外機背面のフィンが目詰まりしていないか清掃。運転時にファンが正常回転しているか確認。"
      },
      {
        "step": 2,
        "title": "高圧圧力測定",
        "detail": "マニホールドを接続し、実高圧圧力を測定。高圧が跳ね上がっている場合は熱交換不良または過充填。"
      },
      {
        "step": 3,
        "title": "高圧スイッチ導通確認",
        "detail": "圧力が下がっても高圧スイッチが開いたまま(非導通)ならスイッチ不良。"
      }
    ],
    "resetMethod": "熱交換器清掃または高圧低下後、電源再投入。",
    "keywords": [
      "41",
      "高圧カット",
      "圧力過昇",
      "室外ファン",
      "目詰まり",
      "過充填",
      "日立"
    ]
  },
  {
    "id": "hitachi-42",
    "code": "42",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "暖房過負荷（HIPS作動）/ 低圧・冷却水異常",
    "urgency": "high",
    "description": "暖房運転過負荷による高圧保護制御、または冷媒低圧・水冷冷却水温度の異常を検知して保護停止しました。",
    "possibleCauses": [
      "室内フィルター目詰まり・風量低下による暖房高圧上昇",
      "室外機熱交の凍結・除霜不良",
      "冷媒量異常または膨張弁動作不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "フィルター・熱交点検",
        "detail": "室内フィルター清掃と室外機吸い込み側の状態確認。"
      }
    ],
    "resetMethod": "負荷原因解消後、電源リセット。",
    "keywords": [
      "42",
      "暖房過負荷",
      "HIPS",
      "低圧異常",
      "日立"
    ]
  },
  {
    "id": "hitachi-43",
    "code": "43",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "圧縮機過電流・過負荷異常",
    "urgency": "high",
    "description": "圧縮機の運転電流が許容上限値を継続して超過したため、過負荷保護で停止しました。",
    "possibleCauses": [
      "室外機周囲温度の異常高温（炎天下ショートサーキット）",
      "冷媒過充填による高圧・低圧の過大",
      "圧縮機内部の摺動部摩耗・負荷増大"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "クランプメーターで運転電流測定",
        "detail": "実運転電流を測定し、銘板定格電流と比較。"
      },
      {
        "step": 2,
        "title": "室外機放熱環境の点検",
        "detail": "室外機の風通し、フィンの汚れを改善。"
      }
    ],
    "resetMethod": "放熱改善後、電源再投入。",
    "keywords": [
      "43",
      "圧縮機過電流",
      "過負荷",
      "クランプ",
      "日立"
    ]
  },
  {
    "id": "hitachi-44",
    "code": "44",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "低圧上昇防止保護 / 冷房過負荷・膨張弁ロック",
    "urgency": "high",
    "description": "低圧圧力が規定以上に上昇し（冷房過負荷、暖房室外高温、電子膨張弁開ロック等）保護停止しました。",
    "possibleCauses": [
      "電子膨張弁（EV）コネクタ抜け・開固着",
      "室内外熱交の過負荷・冷媒過多",
      "圧力センサ特性ズレ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "膨張弁コネクタと低圧圧力測定",
        "detail": "EVコイル導通・コネクタ接続と高低圧圧力を計測。"
      }
    ],
    "resetMethod": "修理・負荷軽減後、電源リセット。",
    "keywords": [
      "44",
      "低圧上昇",
      "過負荷",
      "膨張弁",
      "日立"
    ]
  },
  {
    "id": "hitachi-45",
    "code": "45",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "高圧圧力上昇防止保護作動（過負荷運転）",
    "urgency": "high",
    "description": "冷凍サイクルの高圧側圧力が保護設定値まで上昇し、高圧上昇防止制御で停止しました。",
    "possibleCauses": [
      "室外機アルミフィン目詰まり・ショートサーキット",
      "冷媒ガスの過剰封入・不凝縮ガス混入",
      "室外ファン回転数低下"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "放熱環境・冷媒圧力確認",
        "detail": "高圧ゲージ圧を確認し、フィン洗浄および風路確保を実施。"
      }
    ],
    "resetMethod": "放熱改善後、電源リセット。",
    "keywords": [
      "45",
      "高圧上昇",
      "過負荷",
      "放熱不良",
      "日立"
    ]
  },
  {
    "id": "hitachi-47",
    "code": "47",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "低圧圧力低下防止保護作動（真空運転・冷媒不足）",
    "urgency": "high",
    "description": "低圧圧力が規定下限以下まで低下（真空運転防止または冷媒不足状態）したため保護停止しました。",
    "possibleCauses": [
      "冷媒ガス漏れ・冷媒不足",
      "電子膨張弁の全閉ロック・配管詰まり",
      "ストップバルブ閉め忘れ"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "低圧ゲージ圧・バルブ確認",
        "detail": "サービスバルブ全開確認後、マニホールドゲージで残留冷媒圧を測定。"
      }
    ],
    "resetMethod": "ガス漏れ修理・冷媒充填後、電源リセット。",
    "keywords": [
      "47",
      "低圧低下",
      "ガス不足",
      "冷媒漏れ",
      "真空運転防止",
      "日立"
    ]
  },
  {
    "id": "hitachi-48",
    "code": "48",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "過負荷運転保護作動 / インバータ過電流保護",
    "urgency": "high",
    "description": "冷媒圧力の高負荷または圧縮機電流の過大継続により過負荷保護停止しました。",
    "possibleCauses": [
      "冷媒過多・放熱不良（フィン目詰まり）",
      "電源電圧低下",
      "圧縮機またはインバータ基板異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "運転電流・電圧・フィン清掃点検",
        "detail": "アルミフィン汚れ・冷媒圧力・相電圧を確認。"
      }
    ],
    "resetMethod": "負荷原因解消後、電源リセット。",
    "keywords": [
      "48",
      "過負荷",
      "インバータ過電流",
      "放熱不良",
      "日立"
    ]
  },
  {
    "id": "hitachi-51",
    "code": "51",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "インバーター電流センサ異常（CT異常）",
    "urgency": "medium",
    "description": "インバーター基板上の電流検出センサ（CT）が、圧縮機停止中にもかかわらず電流値を検知するなど異常を示しました。",
    "possibleCauses": [
      "インバーター基板上の電流センサ（CT回路）故障",
      "電流センサコネクタの接触不良",
      "室外機インバーター基板不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "電源リセット",
        "detail": "電源ブレーカーを落として3分後に再投入し、再発するか確認。"
      },
      {
        "step": 2,
        "title": "インバーター基板交換",
        "detail": "再起動直後に51が出る場合はインバーター基板（CT内蔵）を交換。"
      }
    ],
    "resetMethod": "基板交換後、リセット。",
    "keywords": [
      "51",
      "電流センサ",
      "CT異常",
      "インバーター基板",
      "日立"
    ]
  },
  {
    "id": "hitachi-52",
    "code": "52",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "インバータ過電流保護 / コンプレッサーモジュール異常",
    "urgency": "high",
    "description": "インバータ出力過電流検知回路が作動し、コンプレッサー駆動を停止しました。",
    "possibleCauses": [
      "インバータパワートランジスタ故障",
      "圧縮機巻線ショート・ロック",
      "欠相・電源瞬断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機メガ測定・電源点検",
        "detail": "絶縁抵抗（1MΩ以上）およびU/V/W相抵抗測定。"
      }
    ],
    "resetMethod": "部品交換後、電源リセット。",
    "keywords": [
      "52",
      "インバータ過電流",
      "モジュール",
      "日立"
    ]
  },
  {
    "id": "hitachi-53",
    "code": "53",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "インバーターIPM保護作動（パワートランジスタ異常）",
    "urgency": "critical",
    "description": "インバーターの心臓部であるパワーモジュール（IPM）が過熱、過電流、または駆動電源電圧低下を検知して停止しました。",
    "possibleCauses": [
      "IPM（インテリジェントパワーモジュール）の短絡破損",
      "圧縮機モータの巻線短絡・焼損",
      "インバーター放熱グリス切れ・放熱フィン緩み",
      "室外ファン停止によるインバーターBOX内過熱"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "圧縮機巻線点検",
        "detail": "圧縮機端子(U,V,W)の相間抵抗および絶縁抵抗をメガテスターで測定。"
      },
      {
        "step": 2,
        "title": "IPMダイオード導通測定",
        "detail": "テスターのダイオードレンジでP-U,V,WおよびN-U,V,Wの順方向・逆方向特性を点検。"
      },
      {
        "step": 3,
        "title": "放熱状態点検",
        "detail": "IPMと放熱フィンの密着ネジ緩み、シリコングリスの乾燥がないか確認。"
      }
    ],
    "resetMethod": "不良部品（基板または圧縮機）交換後、電源再投入。",
    "keywords": [
      "53",
      "IPM",
      "パワートランジスタ",
      "過熱",
      "短絡",
      "インバーター",
      "日立"
    ]
  },
  {
    "id": "hitachi-54",
    "code": "54",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "インバーター放熱フィンサーミスタ過熱異常",
    "urgency": "high",
    "description": "インバーターパワートランジスタの放熱フィン温度が異常上昇（約95℃〜105℃以上）したため停止しました。",
    "possibleCauses": [
      "放熱フィンへのホコリ・油汚れ堆積による冷却不良",
      "室外ファンモータの停止・風量不足",
      "インバーター冷却ダクトの詰まり・変形",
      "フィンサーミスタの特性異常"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "放熱フィンの目視点検・清掃",
        "detail": "基板背面のアルミ放熱フィンにホコリが詰まっていないか確認しブラシで清掃。"
      },
      {
        "step": 2,
        "title": "室外ファン運転確認",
        "detail": "室外ファンが正常回転して電装品箱に冷却風が送られているか確認。"
      },
      {
        "step": 3,
        "title": "フィンサーミスタ抵抗値点検",
        "detail": "冷却後も異常表示が消えない場合はフィンサーミスタを点検・交換。"
      }
    ],
    "resetMethod": "冷却・清掃後、電源再投入。",
    "keywords": [
      "54",
      "放熱フィン",
      "フィン温度",
      "インバーター過熱",
      "日立"
    ]
  },
  {
    "id": "hitachi-55",
    "code": "55",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "インバーター基板不動作異常（駆動信号異常）",
    "urgency": "high",
    "description": "インバータモジュールから正常な出力が得られず不動作と判定しました。",
    "possibleCauses": [
      "落雷サージ等によるインバータ基板破損",
      "ノイズフィルタ基板・主回路ヒューズ溶断"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "インバータ基板・ヒューズ点検",
        "detail": "ブレーカー遮断後、電源系ヒューズおよびDC電圧立ち上がりを点検。"
      }
    ],
    "resetMethod": "インバータ基板交換後、リセット。",
    "keywords": [
      "55",
      "インバータ不動作",
      "基板破損",
      "サージ",
      "日立"
    ]
  },
  {
    "id": "hitachi-56",
    "code": "56",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "ファンモータ回転位置検出ステータス異常",
    "urgency": "high",
    "description": "室外ファンモータ（またはDCモータ）の位置検出回路が回転状態を正常検出できません。",
    "possibleCauses": [
      "強風（逆風）による始動失敗",
      "ファンモータ内部センサ・コネクタ不良",
      "ファンコントローラ基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "ファン拘束・コネクタ確認",
        "detail": "風向や異物噛み込みがないか確認し、再起動テスト。"
      }
    ],
    "resetMethod": "原因解消後、電源リセット。",
    "keywords": [
      "56",
      "ファン",
      "位置検出",
      "強風",
      "日立"
    ]
  },
  {
    "id": "hitachi-57",
    "code": "57",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外ファンモータ異常（ファン保護作動）",
    "urgency": "high",
    "description": "室外ファンモータの過電流、ファンロック、または回転数検出異常を検知しました。",
    "possibleCauses": [
      "室外プロペラファンへの異物噛み込み（木の枝、ゴミ、氷結）",
      "強風（台風等）によるファン逆回転起動負荷",
      "室外DCファンモータの故障（ベアリング固着、巻線短絡）",
      "室外ファンコントローラ基板（ファンインバーター）不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "プロペラファンの手動回転点検",
        "detail": "電源を切り、ファンを手で回して軽く回転するか確認（異物・引っ掛かりの有無）。"
      },
      {
        "step": 2,
        "title": "ファンモータコネクタ・電圧点検",
        "detail": "ファンモータ電源電圧（DC280V〜330V）および制御電圧（DC15V）がきているか測定。"
      },
      {
        "step": 3,
        "title": "モータまたはファン基板交換",
        "detail": "モータロック時はモータ交換、電圧出力なしならファン基板交換。"
      }
    ],
    "resetMethod": "異物除去または部品交換後、ブレーカーリセット。",
    "keywords": [
      "57",
      "室外ファン",
      "ファンモータ",
      "DCファン",
      "ロック",
      "日立"
    ]
  },
  {
    "id": "hitachi-58",
    "code": "58",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "室外ファンコントローラ通信異常",
    "urgency": "high",
    "description": "室外メイン基板とファンモータ専用インバーターコントローラ間の通信異常を検知しました。",
    "possibleCauses": [
      "ファンコントローラ基板の電源ヒューズ断線",
      "基板間接続ハーネスの接触不良・外れ",
      "ファンコントローラ基板自体の故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "基板間ハーネス接続点検",
        "detail": "制御基板とファン基板間の通信コネクタを点検。"
      },
      {
        "step": 2,
        "title": "ファン基板交換",
        "detail": "配線正常ならファンコントローラ基板を交換。"
      }
    ],
    "resetMethod": "電源再投入。",
    "keywords": [
      "58",
      "ファンコントローラ",
      "ファン基板",
      "室外",
      "日立"
    ]
  },
  {
    "id": "hitachi-c1",
    "code": "C1",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "冷暖切換ユニット接続異常（機種によりリモコン通信）",
    "urgency": "medium",
    "description": "ビル用マルチ等の冷暖切換（CH）ユニットが1つの室内系統に2台以上接続されている等、接続異常を検知しました（一部機種ではリモコン伝送異常を示します）。",
    "possibleCauses": [
      "CHユニットの重複接続・配線ミス",
      "リモコン配線・信号線の接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "CHユニット接続・リモコン線確認",
        "detail": "ビルマルチの冷暖切換ユニット接続状態、およびリモコン端子台の導通・電圧を確認。"
      }
    ],
    "resetMethod": "接続修正後、電源リセット。",
    "keywords": [
      "C1",
      "冷暖切換",
      "CHユニット",
      "リモコン",
      "伝送異常",
      "日立"
    ]
  },
  {
    "id": "hitachi-ee",
    "code": "EE",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室外機",
    "title": "圧縮機保護警報（緊急ロックアウト）",
    "urgency": "critical",
    "description": "重大な冷凍サイクル異常または過電流が短時間内に連続して発生したため、機器保護のためにシステム全体が完全ロックアウト停止しました。",
    "possibleCauses": [
      "圧縮機過電流（アラーム39）の連続発報",
      "高圧過昇（アラーム41）の連続発報",
      "吐出温度過昇（アラーム07）の連続発報",
      "圧縮機内部の重大な機械的破損"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "エラー履歴の確認",
        "detail": "リモコンのチェックモード等で、EE直前に発報していた根本アラーム（07, 39, 41等）を確認。"
      },
      {
        "step": 2,
        "title": "根本原因の修理",
        "detail": "単なる電源リセットでは復帰しない場合があるため、冷媒漏れ・ファン停止・圧縮機破損等の根本原因を完全修理。"
      }
    ],
    "resetMethod": "根本原因修理後、室外機・室内機電源を完全遮断し、5分以上待機後に再投入。",
    "keywords": [
      "ee",
      "EE",
      "保護警報",
      "ロックアウト",
      "緊急停止",
      "圧縮機保護",
      "日立"
    ]
  },
  {
    "id": "hitachi-b1",
    "code": "b1",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "室内ユニットアドレス設定異常",
    "urgency": "medium",
    "description": "室内機基板のアドレス設定が規定の範囲（0〜15または0〜63）を超えているか、設定ミスを検知しました。",
    "possibleCauses": [
      "室内機制御基板のロータリースイッチ(RSW)・ディップスイッチ(DSW)の設定誤り",
      "設定スイッチの接触不良"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "アドレススイッチ設定確認",
        "detail": "室内機基板のRSWおよびDSWの設定値を仕様書に従って正しく再設定。"
      }
    ],
    "resetMethod": "設定修正後、電源を再投入。",
    "keywords": [
      "b1",
      "B1",
      "アドレス設定",
      "室内アドレス",
      "日立"
    ]
  },
  {
    "id": "hitachi-b2",
    "code": "b2",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "室内外接続設定・冷媒系統番号誤り",
    "urgency": "medium",
    "description": "室内機と室外機間の冷媒系統設定またはH-LINK設定に不整合があります。",
    "possibleCauses": [
      "冷媒系統スイッチ（DSW）の設定誤り・別系統干渉"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "DSW設定スイッチ点検",
        "detail": "室内外の冷媒系統設定番号が一致しているか確認。"
      }
    ],
    "resetMethod": "設定修正後、電源リセット。",
    "keywords": [
      "b2",
      "B2",
      "系統設定",
      "H-LINK",
      "日立"
    ]
  },
  {
    "id": "hitachi-b3",
    "code": "b3",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "リモコン",
    "title": "室内ユニット・リモコン組み合わせ誤り",
    "urgency": "medium",
    "description": "接続されている室内機に対し非対応の仕様・世代のリモコンが接続されています。",
    "possibleCauses": [
      "H-LINK対応/非対応リモコンの誤使用",
      "リモコン配線の接続ミス"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "適合リモコン型番確認",
        "detail": "室内機に対応するリモコン型式か確認。"
      }
    ],
    "resetMethod": "適合リモコンへ変更後、電源リセット。",
    "keywords": [
      "b3",
      "B3",
      "リモコン組合せ",
      "機種違い",
      "日立"
    ]
  },
  {
    "id": "hitachi-b4",
    "code": "b4",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "室内外連絡配線・基板間信号異常",
    "urgency": "high",
    "description": "システム伝送設定および配線間に不正な信号を検出しました。",
    "possibleCauses": [
      "通信線の誤結線・他電源混入",
      "基板故障"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "伝送線確認",
        "detail": "H-LINK伝送線に100V/200V誤配線がないか電圧測定。"
      }
    ],
    "resetMethod": "是正後、電源リセット。",
    "keywords": [
      "b4",
      "B4",
      "連絡配線",
      "信号異常",
      "日立"
    ]
  },
  {
    "id": "hitachi-b5",
    "code": "b5",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "システム",
    "title": "室内ユニット接続台数オーバー",
    "urgency": "high",
    "description": "1系統の室外ユニットに接続可能な室内ユニットの上限台数を超えて接続されています。",
    "possibleCauses": [
      "室内ユニット接続台数が室外機許容台数（例：最大16台）を超過",
      "他系統の室内機通信線が誤って混触・渡り接続されている"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "通信配線系統の確認",
        "detail": "室外機端子台から出ている通信線が別系統の冷媒配管系統と混じっていないか渡り配線を追跡確認。"
      },
      {
        "step": 2,
        "title": "接続台数の見直し",
        "detail": "許容台数内に収まるよう配線を分離。"
      }
    ],
    "resetMethod": "配線修正後、全電源を再投入。",
    "keywords": [
      "b5",
      "B5",
      "台数オーバー",
      "接続台数",
      "マルチ",
      "日立"
    ]
  },
  {
    "id": "hitachi-d1",
    "code": "d1",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "冷媒漏えい検知アラーム（冷媒ガス漏れセンサー作動）",
    "urgency": "high",
    "description": "安全対策用の冷媒漏えい検知センサーが室内への冷媒ガス漏れ（A2L等）を検知しました。",
    "possibleCauses": [
      "室内熱交換器や室内フレア部からの冷媒漏れ",
      "センサー周辺のアルコール・溶剤等による誤反応"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "換気と漏洩箇所点検",
        "detail": "直ちに窓を開け換気し、火気厳禁で室内熱交・フレアのガス漏れ検査を実施。"
      }
    ],
    "resetMethod": "漏れ修理・換気およびセンサ交換（検知回数上限時）後にリセット。",
    "keywords": [
      "d1",
      "D1",
      "冷媒漏えい",
      "ガス漏れ",
      "センサー",
      "A2L",
      "R32",
      "日立"
    ]
  },
  {
    "id": "hitachi-d3",
    "code": "d3",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "室内機",
    "title": "冷媒漏えい検知センサー未接続・断線異常",
    "urgency": "medium",
    "description": "安全必須装備の冷媒漏えい検知センサーが接続されていない、またはリード線が断線・寿命に達しています。",
    "possibleCauses": [
      "漏えい検知センサのコネクタ差し忘れ・抜け",
      "センサー素子寿命・断線"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "センサコネクタ・通電状態点検",
        "detail": "室内基板上の漏えいセンサ用コネクタ接続を確認。"
      }
    ],
    "resetMethod": "接続・センサ交換後、電源リセット。",
    "keywords": [
      "d3",
      "D3",
      "漏えいセンサー",
      "未接続",
      "断線",
      "日立"
    ]
  },
  {
    "id": "hitachi-dd",
    "code": "dd",
    "maker": "hitachi",
    "makerName": "日立",
    "unit": "リモコン",
    "title": "リモコン配線誤り（誤接続検知）",
    "urgency": "medium",
    "description": "リモコン配線が誤った端子に接続されているか、他の室内機リモコン線とクロス接続されています。",
    "possibleCauses": [
      "リモコン配線の誤接続",
      "2台リモコン制御時の主・従（親・子）設定誤り"
    ],
    "checkPoints": [
      {
        "step": 1,
        "title": "リモコン配線と極性確認",
        "detail": "室内機側リモコン端子とリモコン側の端子接続が正しいか確認。"
      },
      {
        "step": 2,
        "title": "親機・子機設定確認",
        "detail": "2リモコン制御の場合、片方が「親」、もう片方が「子」に設定されているかリモコン裏面スイッチを確認。"
      }
    ],
    "resetMethod": "配線・スイッチ修正後、電源再投入。",
    "keywords": [
      "dd",
      "DD",
      "リモコン誤配線",
      "2リモコン",
      "日立"
    ]
  }
];

// メーカー一覧定義（全社公式確認ソースURL付）
const MAKERS = [
  {
    id: "all",
    name: "全メーカー",
    shortName: "ALL",
    color: "#ff7a00",
    bg: "#16191f"
  },
  {
    id: "daikin",
    name: "ダイキン",
    shortName: "DAIKIN",
    color: "#00b4d8",
    bg: "rgba(0, 180, 216, 0.12)",
    logoText: "DAIKIN",
    sourceName: "ダイキン工業 公式エラーコード検索",
    sourceUrl: "https://www.daikincc.com/errorcode/"
  },
  {
    id: "panasonic",
    name: "パナソニック",
    shortName: "Panasonic",
    color: "#06d6a0",
    bg: "rgba(6, 214, 160, 0.12)",
    logoText: "Panasonic",
    sourceName: "Panasonic 公式空調サポート / FAQエラーコード一覧",
    sourceUrl: "https://panasonic.co.jp/hvac-cc/biz/",
    sourceUrlAlt: "https://jpn.faq.panasonic.com/app/answers/list/kw/%E3%82%A8%E3%83%A9%E3%83%BC%E3%82%B3%E3%83%BC%E3%83%89"
  },
  {
    id: "toshiba",
    name: "東芝",
    shortName: "TOSHIBA",
    color: "#ff3860",
    bg: "rgba(255, 56, 96, 0.12)",
    logoText: "TOSHIBA",
    sourceName: "日本キヤリア（旧：東芝キヤリア）公式エラーコード検索",
    sourceUrl: "https://www.toshiba-carrier.co.jp/product_search/errorcode/"
  },
  {
    id: "mitsubishi",
    name: "三菱 (電機/重工)",
    shortName: "MITSUBISHI",
    color: "#ff0055",
    bg: "rgba(255, 0, 85, 0.12)",
    logoText: "MITSUBISHI",
    sourceName: "三菱電機 WIN2K 公式点検コード検索システム",
    sourceUrl: "https://www.mitsubishielectric.co.jp/ldg/wink/tc/tc_top.do"
  },
  {
    id: "hitachi",
    name: "日立",
    shortName: "HITACHI",
    color: "#a855f7",
    bg: "rgba(168, 85, 247, 0.12)",
    logoText: "HITACHI",
    sourceName: "日立グローバルライフソリューションズ 公式技術・販促支援サイト",
    sourceUrl: "https://www.hitachi-gls.co.jp/kentatsu/",
    sourceUrlAlt: "https://www.hitachi-gls.co.jp/support/tech/"
  }
];

// クイック症状タグ
const QUICK_SYMPTOMS = [
  { label: "💧 ドレン・水位", query: "ドレン" },
  { label: "🌪 ファン・送風", query: "ファン" },
  { label: "📡 通信・渡り線", query: "通信" },
  { label: "🔥 高圧・圧力", query: "高圧" },
  { label: "🌡 吐出温度・過熱", query: "吐出" },
  { label: "❄ 冷媒・ガス漏れ", query: "冷媒" },
  { label: "🔌 電源・逆相", query: "電源" },
  { label: "📟 基板・インバータ", query: "インバータ" },
  { label: "📍 センサ・サーミスタ", query: "サーミスタ" }
];

// 専用キーパッド用キー定義（左：英字、右：数字テンキー）
const KEYPAD_ALPHA_KEYS = [
  { char: "A", type: "letter" },
  { char: "B", type: "letter" },
  { char: "C", type: "letter" },
  { char: "D", type: "letter" },
  { char: "E", type: "letter" },
  { char: "F", type: "letter" },
  { char: "H", type: "letter" },
  { char: "J", type: "letter" },
  { char: "L", type: "letter" },
  { char: "P", type: "letter", span: "wide" },
  { char: "U", type: "letter", span: "wide" }
];

const KEYPAD_NUM_KEYS = [
  { char: "1", type: "digit" },
  { char: "2", type: "digit" },
  { char: "3", type: "digit" },
  { char: "4", type: "digit" },
  { char: "5", type: "digit" },
  { char: "6", type: "digit" },
  { char: "7", type: "digit" },
  { char: "8", type: "digit" },
  { char: "9", type: "digit" },
  { char: "CLR", type: "action", action: "clear", label: "C" },
  { char: "0", type: "digit" },
  { char: "BS", type: "action", action: "backspace", label: "⌫" }
];

const KEYPAD_KEYS = [...KEYPAD_ALPHA_KEYS, ...KEYPAD_NUM_KEYS];
