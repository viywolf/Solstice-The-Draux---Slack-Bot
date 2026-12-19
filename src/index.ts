import { App } from "@slack/bolt";
import { config } from "dotenv";
import { match } from "node:assert";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}>!`)
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');

    app.message(';', async({ message, say }) => {
        await say(`Wow! It's my favourite punctuation mark;;. (Eats your ; )`)
    });

    app.command('/check-punctuation', async ({ command, ack, respond }) => {
        await ack();

        var input_text = command.text;

        if (input_text == ""){
            await respond({text: "Include a sentence for me to check!"});
            return;
        }

        var punctuation = ['.', ',', '\'', '\"', '!', '?', ':', ';', '(', ')','…', '‘', '’', '“', '”'];
        var punc_count = 0;

        for (var letter of input_text){
            for (var punc of punctuation){
                if (letter == punc){
                    punc_count += 1;
                    if (punc == '…'){
                        punc_count += 2;
                    }
                }
            }
        }
        
        var response = "";

        if (punc_count > 10){
            response = "Woww!! " + punc_count.toString() + " punctuations!!! Can I have some please??";
        }
        else if (punc_count > 6){
            response = "Ooo. That's a pretty decent amount of punctuation marks! " + punc_count.toString() + " is nothing to scoff at.";
        }
        else if (punc_count > 3){
            response = punc_count.toString() + " punctuation marks! A good meal.";
        }
        else if (punc_count > 1){
            response = "Only " + punc_count.toString() + " punctuation marks? Well, it's not a bad snack.";
        }
        else if (punc_count == 1){
            response = "That sentence only has one punctuation mark! That's not very grammatical of you.";
        }
        else if (punc_count == 0){
            response = "There's no punctuation marks in that sentence??!!! Don't worry, I can give you some!!!!!!!!!!!!";
        }

        await respond({ text : response });
    });

})();