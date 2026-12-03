DROP POLICY IF EXISTS "own messages" ON public.messages;

CREATE POLICY "Users select own messages"
  ON public.messages
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users insert own user messages"
  ON public.messages
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id AND role = 'user');

CREATE POLICY "Users update own user messages"
  ON public.messages
  FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id AND role = 'user')
  WITH CHECK ((select auth.uid()) = user_id AND role = 'user');

CREATE POLICY "Users delete own messages"
  ON public.messages
  FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);