import { handleChat, type ChatEnv } from '../../src/server/chat';

type PagesContext = {
  request: Request;
  env: ChatEnv;
};

export const onRequest = async ({ request, env }: PagesContext) => handleChat(request, env);