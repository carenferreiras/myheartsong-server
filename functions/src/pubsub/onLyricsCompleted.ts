/* eslint-disable max-len */
import { onMessagePublished } from "firebase-functions/pubsub";
import { BREVO_API_KEY } from "..";
import Brevo from "../services/Brevo";
// import Whatsapp from "../services/Whatsapp";

export const onLyricsCompletedPubSub = onMessagePublished(
  "lyrics-completed",
  async (event) => {
    const { message, subscription } = event.data;

    const brevo = new Brevo(BREVO_API_KEY.value());
    // const whastapp = new Whatsapp(ZAP_API_KEY.value());

    const data = message.json;

    const PREVIEW_READY_TEMPLATE_ID = 3;

    // const sendMessageText = whastapp.sendTransactionalMessage({
    //   number: `55${data.phone}`,
    //   text: `Ready! 🚀\n    Your lyrics are now available. Access: ${data.previewUrl}`,
    // });

    const sendTransactionalEmail = brevo.sendTransactionalEmail({
      subject: "Your lyrics are ready! - Your Online Music",
      sender: {
        email: "no-reply@myheartsong.co",
        name: "Your Online Music",
      },
      to: [{ email: data.email }],
      templateId: PREVIEW_READY_TEMPLATE_ID,
      params: {
        URL_STATUS_ORDER: data.previewUrl,
      },
    });

    await Promise.allSettled([sendTransactionalEmail]);

    console.log("Lyrics Preview completed Pub/Sub triggered", {
      data,
      subscription,
    });
  },
);
