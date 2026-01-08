-- Insert demo profiles (using predefined UUIDs for consistency)
-- These will be linked to auth.users after signup in real scenario
INSERT INTO public.profiles (id, email, display_name, first_name, last_name, role, country, bio)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'alice@example.com', 'Alice Chen', 'Alice', 'Chen', 'player', 'China', 'Professional player'),
  ('22222222-2222-2222-2222-222222222222', 'bob@example.com', 'Bob Martinez', 'Bob', 'Martinez', 'player', 'Spain', 'Competitive player'),
  ('33333333-3333-3333-3333-333333333333', 'carol@example.com', 'Carol Johnson', 'Carol', 'Johnson', 'organizer', 'USA', 'Tournament organizer'),
  ('44444444-4444-4444-4444-444444444444', 'david@example.com', 'David Lee', 'David', 'Lee', 'official', 'Singapore', 'Certified official'),
  ('55555555-5555-5555-5555-555555555555', 'emma@example.com', 'Emma Wilson', 'Emma', 'Wilson', 'coach', 'UK', 'Professional coach')
ON CONFLICT (id) DO NOTHING;

-- Insert demo player stats
INSERT INTO public.player_stats (player_id, elo_rating, total_matches, wins, losses, tournaments_played)
VALUES
  ('11111111-1111-1111-1111-111111111111', 2100, 45, 32, 13, 5),
  ('22222222-2222-2222-2222-222222222222', 1950, 38, 25, 13, 4),
  ('33333333-3333-3333-3333-333333333333', 1850, 25, 15, 10, 3),
  ('44444444-4444-4444-4444-444444444444', 1700, 15, 8, 7, 2),
  ('55555555-5555-5555-5555-555555555555', 1600, 0, 0, 0, 0)
ON CONFLICT (player_id) DO NOTHING;

-- Insert demo tournaments
INSERT INTO public.tournaments (id, name, description, start_date, end_date, location, organizer_id, format, status, featured)
VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Asian Championship 2025', 'Premier table tennis championship for Asian players', '2025-02-10', '2025-02-15', 'Shanghai, China', '33333333-3333-3333-3333-333333333333', 'single', 'upcoming', true),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'European Open 2025', 'International tournament open to all players', '2025-03-01', '2025-03-07', 'Berlin, Germany', '33333333-3333-3333-3333-333333333333', 'single', 'upcoming', true),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Local Club Championship', 'Community tournament', '2025-01-20', '2025-01-22', 'New York, USA', '33333333-3333-3333-3333-333333333333', 'single', 'upcoming', false)
ON CONFLICT (id) DO NOTHING;

-- Insert demo matches
INSERT INTO public.matches (id, tournament_id, player1_id, player2_id, official_id, status, start_time, match_format, winner_id)
VALUES
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 'completed', '2025-01-15 10:00:00+00', 'bo5', '11111111-1111-1111-1111-111111111111'),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', '44444444-4444-4444-4444-444444444444', 'scheduled', '2025-02-10 14:00:00+00', 'bo3', NULL)
ON CONFLICT (id) DO NOTHING;

-- Insert demo games
INSERT INTO public.games (id, match_id, game_number, player1_score, player2_score, winner_id, title)
VALUES
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 1, 11, 8, '11111111-1111-1111-1111-111111111111', 'Game 1 - Strong start'),
  ('10101010-1010-1010-1010-101010101010', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 2, 9, 11, '22222222-2222-2222-2222-222222222222', 'Game 2 - Comeback'),
  ('11111111-1111-1111-1111-111111111112', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 3, 11, 7, '11111111-1111-1111-1111-111111111111', 'Game 3 - Decisive')
ON CONFLICT (id) DO NOTHING;
