-- Table pour stocker les projets d'étude de faisabilité
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Informations personnelles
  user_name VARCHAR(255) NOT NULL,
  user_email VARCHAR(255) NOT NULL,
  user_phone VARCHAR(50),
  
  -- Paramètres du projet
  project_name VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  start_date DATE NOT NULL,
  
  -- Animaux (JSON array)
  animals JSONB NOT NULL DEFAULT '[]'::jsonb,
  
  -- Résultats calculés
  calculated_surface_area DECIMAL(10, 2),
  calculated_initial_budget DECIMAL(15, 2),
  
  -- Résultats détaillés (JSON)
  calculation_results JSONB,
  
  -- Scénarios financiers (JSON)
  scenarios JSONB,
  
  -- Statut
  status VARCHAR(50) DEFAULT 'draft'
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_projects_user_email ON projects(user_email);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour updated_at
DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
