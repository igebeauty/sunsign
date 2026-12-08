window.SUNSIGNS = window.SUNSIGNS || {};

window.SUNSIGNS.buildDynamicPairingInsight = function (lang, childSign, parentSign) {
  var S = window.SUNSIGNS;
  var ui = S.getUI(lang);
  var childCopy = S.getSignCopy(lang, childSign);
  var parentCopy = S.getSignCopy(lang, parentSign);
  var childDef = S.SIGNS[childSign];
  var parentDef = S.SIGNS[parentSign];
  var tone = S.getElementPairingType(childSign, parentSign);

  var badge =
    tone === 'harmony'
      ? ui.pairingNaturalHarmony
      : tone === 'balance'
      ? ui.pairingGentleBalance
      : ui.pairingDynamicGrowth;

  var elParent = ui.elements[parentDef.element];
  var elChild = ui.elements[childDef.element];

  if (lang === 'zh') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          '\u7236\u6bcd\uff08' +
          elParent +
          '\uff09\u4e0e' +
          childCopy.name +
          '\u5b9d\u5b9d\uff08' +
          elChild +
          '\uff09\u5929\u751f\u9891\u7387\u76f8\u5408\uff0c\u5f7c\u6b64\u7406\u89e3\u6beb\u4e0d\u8d39\u529b\uff0c\u80fd\u81ea\u7136\u653e\u5927' +
          childCopy.childTraitsPos[0] +
          '\u4e0e' +
          childCopy.childTraitsPos[1] +
          '\u7684\u5929\u8d4b\u3002',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          '\uff08' +
          elParent +
          '\uff09\u4e0e' +
          childCopy.name +
          '\uff08' +
          elChild +
          '\uff09\u5f62\u6210\u6e29\u67d4\u4e92\u8865\uff1a\u7236\u6bcd\u7684' +
          parentCopy.parentTraitsPos[0] +
          '\u521a\u597d\u63a5\u4f4f\u5b9d\u5b9d' +
          childCopy.childTraitsPos[0] +
          '\u7684\u7075\u6c14\uff0c\u8ba9\u5bb6\u5ead\u65e2\u6709\u6d3b\u529b\u53c8\u6709\u5b89\u5168\u611f\u3002',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        parentCopy.name +
        '\uff08' +
        elParent +
        '\uff09\u4e0e' +
        childCopy.name +
        '\uff08' +
        elChild +
        '\uff09\u662f\u4e00\u5bf9\u5f7c\u6b64\u62d3\u5bbd\u773c\u754c\u7684\u7ec4\u5408\uff1a\u591a\u4e00\u70b9\u8010\u5fc3\u503e\u542c\uff0c\u5c31\u80fd\u628a\u5dee\u5f02\u5316\u4f5c\u5171\u540c\u6210\u957f\u7684\u793c\u7269\u3002',
    };
  }

  if (lang === 'fr') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          'Un parent ' +
          parentCopy.name +
          ' (' +
          elParent +
          ') et un enfant ' +
          childCopy.name +
          ' (' +
          elChild +
          ') se comprennent instinctivement, nourrissant sans effort ses qualit\u00e9s : ' +
          childCopy.childTraitsPos[0].toLowerCase() +
          ' et ' +
          childCopy.childTraitsPos[1].toLowerCase() +
          '.',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          'Le parent ' +
          parentCopy.name +
          ' (' +
          elParent +
          ') compl\u00e8te harmonieusement l\u2019enfant ' +
          childCopy.name +
          ' (' +
          elChild +
          ') : votre c\u00f4t\u00e9 ' +
          parentCopy.parentTraitsPos[0].toLowerCase() +
          ' soutient son \u00e9lan ' +
          childCopy.childTraitsPos[0].toLowerCase() +
          '.',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        'Entre ' +
        parentCopy.name +
        ' (' +
        elParent +
        ') et ' +
        childCopy.name +
        ' (' +
        elChild +
        '), les rythmes diff\u00e8rent parfois, mais la bienveillance transforme ces contrastes en richesse partag\u00e9e.',
    };
  }

  if (lang === 'es') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          'Un padre/madre ' +
          parentCopy.name +
          ' (' +
          elParent +
          ') y un hijo ' +
          childCopy.name +
          ' (' +
          elChild +
          ') sintonizan de forma natural, potenciando con facilidad su lado ' +
          childCopy.childTraitsPos[0].toLowerCase() +
          ' y ' +
          childCopy.childTraitsPos[1].toLowerCase() +
          '.',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          'La energ\u00eda ' +
          parentCopy.name +
          ' (' +
          elParent +
          ') equilibra a ' +
          childCopy.name +
          ' (' +
          elChild +
          '): tu car\u00e1cter ' +
          parentCopy.parentTraitsPos[0].toLowerCase() +
          ' acompa\u00f1a su esp\u00edritu ' +
          childCopy.childTraitsPos[0].toLowerCase() +
          '.',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        parentCopy.name +
        ' (' +
        elParent +
        ') y ' +
        childCopy.name +
        ' (' +
        elChild +
        ') aprenden mutuamente: escuchando con calma las diferencias, crean un v\u00ednculo lleno de crecimiento.',
    };
  }

  if (lang === 'nl') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          'Een ' +
          parentCopy.name +
          '-ouder (' +
          elParent +
          ') en een ' +
          childCopy.name +
          '-kind (' +
          elChild +
          ') voelen elkaar feilloos aan en versterken elkaars ' +
          childCopy.childTraitsPos[0].toLowerCase() +
          'e aard.',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          ' (' +
          elParent +
          ') en ' +
          childCopy.name +
          ' (' +
          elChild +
          ') vullen elkaar mooi aan: jouw ' +
          parentCopy.parentTraitsPos[0].toLowerCase() +
          'e houding geeft rust aan een ' +
          childCopy.childTraitsPos[0].toLowerCase() +
          ' kind.',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        'Tussen ' +
        parentCopy.name +
        ' (' +
        elParent +
        ') en ' +
        childCopy.name +
        ' (' +
        elChild +
        ') liggen mooie groeikansen: met geduld leren jullie elkaars wereld verrijken.',
    };
  }

  if (lang === 'de') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          'Ein ' +
          parentCopy.name +
          '-Elternteil (' +
          elParent +
          ') und ein ' +
          childCopy.name +
          '-Kind (' +
          elChild +
          ') verstehen sich intuitiv und st\u00e4rken m\u00fchelos ihre gemeinsame Natur.',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          ' (' +
          elParent +
          ') erg\u00e4nzt ' +
          childCopy.name +
          ' (' +
          elChild +
          ') wohltuend: Ruhe und Lebendigkeit halten einander liebevoll im Gleichgewicht.',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        parentCopy.name +
        ' (' +
        elParent +
        ') und ' +
        childCopy.name +
        ' (' +
        elChild +
        ') laden einander zu neuem Blickwinkel ein \u2013 mit Geduld w\u00e4chst daraus tiefe Verbundenheit.',
    };
  }

  if (lang === 'it') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          'Un genitore ' +
          parentCopy.name +
          ' (' +
          elParent +
          ') e un bimbo ' +
          childCopy.name +
          ' (' +
          elChild +
          ') si intendono al volo, nutrendo con naturalezza il suo lato ' +
          childCopy.childTraitsPos[0].toLowerCase() +
          '.',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          "L'energia " +
          parentCopy.name +
          ' (' +
          elParent +
          ') bilancia bene ' +
          childCopy.name +
          ' (' +
          elChild +
          '), unendo sensibilit\u00e0 e slancio in un legame sereno.',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        'Tra ' +
        parentCopy.name +
        ' (' +
        elParent +
        ') e ' +
        childCopy.name +
        ' (' +
        elChild +
        ') i ritmi diversi diventano un ponte prezioso se accolti con ascolto.',
    };
  }

  if (lang === 'pt') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          'Um pai/m\u00e3e de ' +
          parentCopy.name +
          ' (' +
          elParent +
          ') e uma crian\u00e7a de ' +
          childCopy.name +
          ' (' +
          elChild +
          ') se conectam naturalmente, nutrindo seu jeito ' +
          childCopy.childTraitsPos[0].toLowerCase() +
          '.',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          ' (' +
          elParent +
          ') e ' +
          childCopy.name +
          ' (' +
          elChild +
          ') se equilibram com carinho, unindo apoio firme e espontaneidade.',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        'Entre ' +
        parentCopy.name +
        ' (' +
        elParent +
        ') e ' +
        childCopy.name +
        ' (' +
        elChild +
        '), as diferen\u00e7as inspiram aprendizado m\u00fatuo quando guiadas com paci\u00eancia.',
    };
  }

  if (lang === 'ja') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          '\u306e\u89aa\uff08' +
          elParent +
          '\uff09\u3068' +
          childCopy.name +
          '\u306e\u5b50\u3069\u3082\uff08' +
          elChild +
          '\uff09\u306f\u81ea\u7136\u306b\u6ce2\u9577\u304c\u5408\u3044\u3001' +
          childCopy.childTraitsPos[0] +
          '\u306a\u9b45\u529b\u3092\u306e\u3073\u3084\u304b\u306b\u80b2\u3066\u307e\u3059\u3002',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          '\uff08' +
          elParent +
          '\uff09\u3068' +
          childCopy.name +
          '\uff08' +
          elChild +
          '\uff09\u306f\u5fc3\u5730\u3088\u304f\u88dc\u3044\u5408\u3046\u7d44\u307f\u5408\u308f\u305b\u3002\u5b89\u5fc3\u611f\u3068\u523a\u6fc0\u306e\u30d0\u30e9\u30f3\u30b9\u304c\u7d76\u5999\u3067\u3059\u3002',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        parentCopy.name +
        '\uff08' +
        elParent +
        '\uff09\u3068' +
        childCopy.name +
        '\uff08' +
        elChild +
        '\uff09\u306f\u9055\u3046\u8996\u70b9\u304b\u3089\u4e16\u754c\u3092\u5e83\u3052\u5408\u3048\u308b\u95a2\u4fc2\u3002\u4e01\u5be7\u306a\u5bfe\u8a71\u304c\u7d46\u3092\u6df1\u3081\u307e\u3059\u3002',
    };
  }

  if (lang === 'ko') {
    if (tone === 'harmony') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          ' \ubd80\ubaa8(' +
          elParent +
          ')\uc640 ' +
          childCopy.name +
          ' \uc544\uc774(' +
          elChild +
          ')\ub294 \ubcc4\ub2e4\ub978 \uc124\uba85 \uc5c6\uc774\ub3c4 \ud638\ud761\uc774 \uc798 \ub9de\uc544 ' +
          childCopy.childTraitsPos[0] +
          ' \uae30\uc9c8\uc744 \uc790\uc5f0\uc2a4\ub7fd\uac8c \uaf43\ud53c\uc6c1\ub2c8\ub2e4.',
      };
    }
    if (tone === 'balance') {
      return {
        badge: badge,
        tone: tone,
        summary:
          parentCopy.name +
          '(' +
          elParent +
          ')\uc640 ' +
          childCopy.name +
          '(' +
          elChild +
          ')\ub294 \uc11c\ub85c\uc758 \ube48\ud2c8\uc744 \ub530\ub73b\ud558\uac8c \ucc44\uc6cc \uc8fc\uba70 \uc548\uc815\uacfc \ud65c\ub825\uc758 \uade0\ud615\uc744 \uc774\ub8f9\ub2c8\ub2e4.',
      };
    }
    return {
      badge: badge,
      tone: tone,
      summary:
        parentCopy.name +
        '(' +
        elParent +
        ')\uc640 ' +
        childCopy.name +
        '(' +
        elChild +
        ')\ub294 \ub2e4\ub984\uc744 \ud1b5\ud574 \uc2dc\uc57c\ub97c \ub113\ud600 \uac00\ub294 \uad00\uacc4\uc785\ub2c8\ub2e4. \uc778\ub0b4\uc2ec \uc788\ub294 \ub300\ud654\uac00 \uae4a\uc740 \uc720\ub300\ub97c \ub9cc\ub4ed\ub2c8\ub2e4.',
    };
  }

  if (tone === 'harmony') {
    return {
      badge: badge,
      tone: tone,
      summary:
        'A ' +
        parentCopy.name +
        ' parent (' +
        elParent +
        ') and ' +
        childCopy.name +
        ' child (' +
        elChild +
        ") share an effortless cosmic rhythm\u2014naturally nurturing your child's " +
        childCopy.childTraitsPos[0].toLowerCase() +
        ' and ' +
        childCopy.childTraitsPos[1].toLowerCase() +
        ' spirit.',
    };
  }
  if (tone === 'balance') {
    return {
      badge: badge,
      tone: tone,
      summary:
        parentCopy.name +
        ' (' +
        elParent +
        ') and ' +
        childCopy.name +
        ' (' +
        elChild +
        ') complement each other warmly: your ' +
        parentCopy.parentTraitsPos[0].toLowerCase() +
        ' presence anchors and inspires a ' +
        childCopy.childTraitsPos[0].toLowerCase() +
        ' child.',
    };
  }
  return {
    badge: badge,
    tone: tone,
    summary:
      parentCopy.name +
      ' (' +
      elParent +
      ') and ' +
      childCopy.name +
      ' (' +
      elChild +
      ') bring contrasting elements together\u2014when met with patience and humor, differences become lifelong gifts.',
  };
};
