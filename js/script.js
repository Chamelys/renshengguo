document.addEventListener('DOMContentLoaded', function() {
    // 表单提交事件
    const form = document.getElementById('divination-form');
    const resultDiv = document.getElementById('result');
    const newReadingBtn = document.getElementById('new-reading');
    
    // 聊天相关元素
    const chatContainer = document.getElementById('chat-container');
    const chatToggle = document.getElementById('chat-toggle');
    const closeChat = document.getElementById('close-chat');
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendMessage = document.getElementById('send-message');
    
    // 对话历史
    let conversationHistory = [];
    
    // 易经卦象数据（64卦中的部分卦象）
    const hexagrams = [
        {
            name: "乾卦",
            symbol: "䷀",
            interpretation: "乾卦象征天，代表刚健、积极向上的精神。当前您的问题需要您以积极主动的态度去面对。保持坚定的信念和不懈的努力，事情会朝着好的方向发展。但要注意刚强过度可能带来不利，需适当柔和。"
        },
        {
            name: "坤卦",
            symbol: "䷁",
            interpretation: "坤卦象征地，代表柔顺、包容的品质。面对当前的问题，您需要以柔克刚，保持耐心和包容心。顺应时势，厚德载物，问题会得到解决。但要注意不可过于消极被动，需在适当时候展现自己的立场。"
        },
        {
            name: "屯卦",
            symbol: "䷂",
            interpretation: "屯卦象征初生，代表事物的起始阶段。您的问题正处于萌芽状态，需要耐心培育。虽然过程可能充满困难，但只要坚持正道，终会获得成功。此时不宜急躁冒进，应稳扎稳打。"
        },
        {
            name: "蒙卦",
            symbol: "䷃",
            interpretation: "蒙卦象征启蒙，代表需要学习和指导。当前您对问题的认识还不够清晰，需要多方请教，虚心学习。通过正确的教育和引导，您将获得新的认知，问题也会迎刃而解。"
        },
        {
            name: "需卦",
            symbol: "䷄",
            interpretation: "需卦象征等待，代表需要耐心和时机。您的问题目前不宜急于求成，需要等待合适的时机。保持坚定的信念，同时做好充分准备，当机会来临时便能把握住。"
        },
        {
            name: "讼卦",
            symbol: "䷅",
            interpretation: "讼卦象征争讼，代表矛盾和冲突。当前您面临的问题可能涉及与他人的分歧或纠纷。此时应以和为贵，尽量通过沟通协商解决，避免正面冲突。若不得不面对争议，也要坚持正义，保持理性。"
        },
        {
            name: "师卦",
            symbol: "䷆",
            interpretation: "师卦象征兵众，代表需要组织和领导。您的问题需要借助集体的力量来解决。此时要注重团队合作，选贤任能，以正道统御众人，方能成功。"
        },
        {
            name: "比卦",
            symbol: "䷇",
            interpretation: "比卦象征亲密，代表团结和合作。当前您需要与他人建立良好的关系，通过合作来解决问题。真诚待人，广结善缘，将为您带来支持和帮助。"
        },
        {
            name: "小畜卦",
            symbol: "䷈",
            interpretation: "小畜卦象征小有积蓄，代表力量还在积蓄阶段。当前您的问题需要循序渐进地解决，不可急于求成。虽有小成就，但要保持谦逊，继续积累实力，为将来的大发展做准备。"
        },
        {
            name: "履卦",
            symbol: "䷉",
            interpretation: "履卦象征行走，代表实践和行动。面对当前的问题，光有想法是不够的，需要付诸实际行动。在行动中要谨慎小心，遵循正道，即使遇到困难也能化险为夷。"
        },
        {
            name: "泰卦",
            symbol: "䷊",
            interpretation: "泰卦象征通泰，代表顺利和和谐。当前您的问题正处于良好的发展态势，各种条件都比较有利。要珍惜这个时机，积极行动，顺势而为，问题将得到圆满解决。"
        },
        {
            name: "否卦",
            symbol: "䷋",
            interpretation: "否卦象征闭塞，代表困难和阻碍。当前您面临的问题可能处于不利的环境中，需要保持耐心和信心。虽然暂时困顿，但否极泰来，只要坚持正道，终会迎来转机。"
        },
        {
            name: "同人卦",
            symbol: "䷌",
            interpretation: "同人卦象征与人和同，代表团结协作。解决当前的问题需要与他人合作，求同存异。以诚待人，广结善缘，通过集体的智慧和力量，问题将更容易得到解决。"
        },
        {
            name: "大有卦",
            symbol: "䷍",
            interpretation: "大有卦象征大有收获，代表成功和丰盛。您的问题将得到很好的解决，并且会有意外的收获。在成功时要保持谦逊，分享成果，这样才能保持长久的繁荣。"
        },
        {
            name: "谦卦",
            symbol: "䷎",
            interpretation: "谦卦象征谦虚，代表谦逊的美德。在处理当前问题时，保持谦虚的态度非常重要。谦受益，满招损，以谦逊之心待人处事，将得到他人的支持和帮助，问题也会顺利解决。"
        },
        {
            name: "豫卦",
            symbol: "䷏",
            interpretation: "豫卦象征喜悦，代表安逸和预备。当前您的问题需要在轻松愉快的心态中解决。但要注意居安思危，未雨绸缪，在顺境中做好应对变化的准备。"
        },
        {
            name: "随卦",
            symbol: "䷐",
            interpretation: "随卦象征随从，代表适应和跟随。面对当前的问题，需要灵活变通，顺势而为。不要固执己见，应根据情况的变化调整策略，跟随时势发展，问题将更容易解决。"
        },
        {
            name: "蛊卦",
            symbol: "䷑",
            interpretation: "蛊卦象征整治，代表需要改革和整顿。当前您的问题源于积弊或混乱，需要大刀阔斧地进行改革。要有勇气面对困难，拨乱反正，通过彻底的整治使问题得到根本解决。"
        },
        {
            name: "临卦",
            symbol: "䷒",
            interpretation: "临卦象征降临，代表管理和领导。当前您需要以积极主动的态度处理问题，像领导者一样承担责任。以宽容和仁慈之心对待他人，问题将在您的引导下得到解决。"
        },
        {
            name: "观卦",
            symbol: "䷓",
            interpretation: "观卦象征观察，代表审视和了解。当前您需要冷静观察问题的各个方面，深入了解问题的本质。通过仔细分析和理性判断，您将找到解决问题的正确方法。"
        },
        {
            name: "噬嗑卦",
            symbol: "䷔",
            interpretation: "噬嗑卦象征咀嚼，代表需要克服障碍。当前您的问题如同口中有物需要咬碎，需要果断地清除障碍。在处理问题时要刚柔并济，既要坚决果断，又要合理合法。"
        },
        {
            name: "贲卦",
            symbol: "䷕",
            interpretation: "贲卦象征装饰，代表美化和修饰。当前您的问题需要通过适当的方式加以改善和包装。但要注意内容比形式更重要，不要过分追求表面的华丽而忽略了实质内容。"
        },
        {
            name: "剥卦",
            symbol: "䷖",
            interpretation: "剥卦象征剥落，代表衰退和消除。当前您的问题需要去除表面的虚假和繁杂，直达本质。虽然过程可能有些痛苦，但这是为了去除糟粕，保留精华，为新的发展做准备。"
        },
        {
            name: "复卦",
            symbol: "䷗",
            interpretation: "复卦象征回复，代表回归和复兴。当前您的问题将迎来转机，事物将回归正道。要抓住这个机会，重新开始，以积极的态度面对未来，问题将得到圆满解决。"
        },
        {
            name: "无妄卦",
            symbol: "䷘",
            interpretation: "无妄卦象征不妄为，代表真实和自然。处理当前问题时要遵循自然规律，不要有非分之想或强求之事。保持诚实和真实，避免虚妄的行为，问题将在正道中得到解决。"
        },
        {
            name: "大畜卦",
            symbol: "䷙",
            interpretation: "大畜卦象征大的积蓄，代表积累和储备。当前您的问题需要通过长期的积累和准备来解决。要有耐心，不断充实自己，积蓄力量，当条件成熟时问题将迎刃而解。"
        },
        {
            name: "颐卦",
            symbol: "䷚",
            interpretation: "颐卦象征颐养，代表修养和滋养。当前您的问题需要通过自我修养和调整来解决。要注意身心的平衡，适当休息和调节，通过内在的提升来应对外在的挑战。"
        },
        {
            name: "大过卦",
            symbol: "䷛",
            interpretation: "大过卦象征大的过度，代表非常时期需要非常手段。当前您的问题可能比较特殊和紧急，需要采取非常规的方法来解决。虽然有一定风险，但在特殊情况下要敢于承担责任，果断行动。"
        },
        {
            name: "坎卦",
            symbol: "䷜",
            interpretation: "坎卦象征水陷，代表危险和困难。当前您面临的问题如同陷入险境，需要保持冷静和坚韧。要相信车到山前必有路，通过智慧和毅力，一定能够化险为夷，走出困境。"
        },
        {
            name: "离卦",
            symbol: "䷝",
            interpretation: "离卦象征依附，代表光明和依附。当前您的问题需要找到正确的依靠和方向。要像火一样光明磊落，同时也要有所依附，不能盲目行动。通过正确的引导和帮助，问题将得到解决。"
        }
    ];
    
    // 表单提交处理
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取用户问题
        const question = document.getElementById('question').value;
        
        // 显示加载状态
        document.getElementById('hexagram').innerHTML = '<div class="symbol">🔮</div><p>正在为您抽签算卦...</p>';
        resultDiv.classList.remove('hidden');
        
        // 模拟抽签过程
        setTimeout(function() {
            // 随机选择一个卦象
            const randomIndex = Math.floor(Math.random() * hexagrams.length);
            const selectedHexagram = hexagrams[randomIndex];
            
            // 显示结果
            document.getElementById('hexagram').innerHTML = `
                <h4>${selectedHexagram.name}</h4>
                <div class="symbol">${selectedHexagram.symbol}</div>
            `;
            document.getElementById('interpretation').textContent = selectedHexagram.interpretation;
            
            // 滚动到结果区域
            resultDiv.scrollIntoView({ behavior: 'smooth' });
        }, 2000);
    });
    
    // 再算一次按钮处理
    newReadingBtn.addEventListener('click', function() {
        // 清空问题输入框
        document.getElementById('question').value = '';
        
        // 隐藏结果区域
        resultDiv.classList.add('hidden');
        
        // 滚动到表单顶部
        form.scrollIntoView({ behavior: 'smooth' });
    });
    
    // 平滑滚动导航
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
    
    // 数字人聊天功能
    chatToggle.addEventListener('click', function() {
        chatContainer.classList.toggle('hidden');
    });
    
    closeChat.addEventListener('click', function() {
        chatContainer.classList.add('hidden');
    });
    
    // 发送消息功能
    sendMessage.addEventListener('click', function() {
        const message = userInput.value.trim();
        if (message) {
            // 添加用户消息
            addMessage(message, 'user');
            userInput.value = '';
            
            // 模拟数字人思考时间
            setTimeout(function() {
                // 获取数字人回应
                const response = getDigitalHumanResponse(message);
                // 添加数字人消息
                addMessage(response, 'bot');
            }, 1000);
        }
    });
    
    // 回车发送消息
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage.click();
        }
    });
    
    // 添加消息到聊天窗口
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(sender + '-message');
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        
        // 滚动到底部
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // 数字人回应库
    const responses = [
        "我理解您的感受，这确实是一个让人困扰的问题。",
        "感谢您愿意分享这些，让我们一起来面对这个挑战。",
        "每个人都会遇到困难，重要的是我们如何应对它们。",
        "您的感受我很理解，这确实是不容易处理的情况。",
        "请不要过于担心，让我们一步一步来分析这个问题。",
        "听起来您正处在一个关键的时刻，让我们看看有什么解决办法。",
        "困难往往是成长的机会，让我们一起寻找突破口。",
        "您的心情我能体会，让我们用智慧来化解这个难题。",
        "易经告诉我们，山重水复疑无路，柳暗花明又一村。",
        "保持一颗平静的心，问题总有解决的办法。",
        "让我们用易经的智慧来指引方向，找到解决之道。",
        "相信自己，您有足够的智慧和能力来处理这个问题。",
        "有时候换个角度看问题，可能会有不一样的发现。",
        "深呼吸，保持冷静，让我们一起分析这个问题。",
        "您已经迈出了第一步，寻求帮助本身就是一种智慧。",
        "易经云：天行健，君子以自强不息。请保持坚强。",
        "让我们用易经的智慧为您点亮前路的明灯。",
        "每一个困难都是通向智慧的阶梯，让我们一起攀登。",
        "请记住，您并不孤单，我会陪伴您一起面对。",
        "让我们用易经的智慧为您拨开迷雾，找到方向。"
    ];
    
    // 获取数字人回应
    function getDigitalHumanResponse(userMessage) {
        // 简单的关键词匹配回应
        if (userMessage.includes('焦虑') || userMessage.includes('担心') || userMessage.includes('害怕')) {
            return "我理解您的焦虑，这是人之常情。易经教导我们要保持内心的平静，山崩于前而色不变。深呼吸，让我们一起面对这些困扰。";
        }
        
        if (userMessage.includes('工作') || userMessage.includes('事业')) {
            return "工作上的困扰是很多人都会遇到的。易经中的乾卦教导我们要自强不息，坤卦告诉我们要厚德载物。在职场中，既要积极进取，也要保持谦逊和包容。";
        }
        
        if (userMessage.includes('感情') || userMessage.includes('爱情') || userMessage.includes('关系')) {
            return "感情问题是人生中的重要课题。易经中的咸卦象征感应，恒卦象征恒久。在感情中，真诚的沟通和持久的耐心是维系关系的关键。";
        }
        
        if (userMessage.includes('家庭') || userMessage.includes('父母') || userMessage.includes('孩子')) {
            return "家庭是我们心灵的港湾。易经中的家人卦强调家庭和睦的重要性。家人之间应当相互理解、包容和支持，共同营造和谐的家庭氛围。";
        }
        
        if (userMessage.includes('迷茫') || userMessage.includes('方向') || userMessage.includes('未来')) {
            return "人生有时会感到迷茫，这是成长的必经之路。易经中的蒙卦象征启蒙，提醒我们需要不断学习和探索。相信自己，道路总会在脚下延伸。";
        }
        
        if (userMessage.includes('健康') || userMessage.includes('身体')) {
            return "身体健康是人生最重要的财富。易经中的颐卦专门讲述养生之道，提醒我们要规律作息，合理饮食，保持身心的平衡与和谐。";
        }
        
        // 默认回应
        const randomIndex = Math.floor(Math.random() * responses.length);
        return responses[randomIndex];
    }
});