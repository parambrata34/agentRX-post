/*
  # Create analysis_history table for RepurposeAI

  1. New Tables
    - `analysis_history`
      - `id` (uuid, primary key) - Unique identifier for each record
      - `analysis_id` (text) - ID of the analysis run
      - `query_type` (text) - Type of query: 'molecule' or 'disease'
      - `query_name` (text) - Name of the molecule or disease being analyzed
      - `status` (text) - Status of the analysis: 'completed', 'in_progress', 'failed'
      - `result_data` (jsonb) - Complete analysis results stored as JSON
      - `created_at` (timestamptz) - Timestamp when analysis was created

  2. Security
    - Enable RLS on `analysis_history` table
    - Add policy to allow all operations for now (demo purposes)

  3. Notes
    - This table stores the history of all drug repurposing analyses
    - Results include candidate diseases/drugs, evidence, and IP assessments
    - Used for displaying analysis history and reproducing past results
*/

CREATE TABLE IF NOT EXISTS analysis_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_id text NOT NULL,
  query_type text NOT NULL CHECK (query_type IN ('molecule', 'disease')),
  query_name text NOT NULL,
  status text NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'in_progress', 'failed')),
  result_data jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE analysis_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations on analysis_history"
  ON analysis_history
  FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_analysis_history_created_at ON analysis_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analysis_history_query_type ON analysis_history(query_type);
