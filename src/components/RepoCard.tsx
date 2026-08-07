import React from 'react';
import { Code, ExternalLink, BookOpen } from 'lucide-react';
import type { Repository } from '../data/repositories';

interface RepoCardProps {
  repo: Repository;
  compact?: boolean;
}

export const RepoCard: React.FC<RepoCardProps> = ({ repo, compact = false }) => {
  const getLanguageBadge = (lang: string) => {
    switch (lang.toLowerCase()) {
      case 'c':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'c#':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'java':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'python':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-zinc-100 text-zinc-800 border-zinc-200';
    }
  };

  const GithubIcon = () => (
    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );

  if (compact) {
    return (
      <div className="p-4 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-400 hover:shadow-sm transition-all flex flex-col justify-between group shadow-2xs">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs sm:text-sm font-bold text-zinc-950 group-hover:text-zinc-800 transition-colors truncate">
              {repo.name}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border shrink-0 ${getLanguageBadge(repo.language)}`}>
              {repo.language}
            </span>
          </div>

          <p className="text-[11px] sm:text-xs text-zinc-600 line-clamp-2 leading-relaxed">
            {repo.description}
          </p>
        </div>

        <div className="pt-2.5 mt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2">
          <span className="text-[10px] text-zinc-500 font-mono truncate">
            {repo.academicContext || 'Repositório GitHub'}
          </span>
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-950 text-zinc-700 hover:text-white transition-colors shrink-0"
            aria-label={`Ver repositório ${repo.name} no GitHub`}
          >
            <GithubIcon />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-400 hover:shadow-md transition-all shadow-2xs flex flex-col justify-between space-y-4 group">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Code className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-900 shrink-0" />
            <h3 className="font-mono text-base sm:text-lg font-bold text-zinc-950 group-hover:text-zinc-800 transition-colors truncate">
              {repo.name}
            </h3>
          </div>

          <span className={`px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-mono font-semibold border shrink-0 ${getLanguageBadge(repo.language)}`}>
            {repo.language}
          </span>
        </div>

        {repo.academicContext && (
          <div className="flex items-center gap-1.5 text-xs text-zinc-600 font-mono">
            <BookOpen className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span className="truncate">{repo.academicContext}</span>
          </div>
        )}

        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
          {repo.description}
        </p>
      </div>

      <div className="space-y-3.5 pt-1">
        <div className="flex flex-wrap gap-1">
          {repo.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-[10px] font-mono text-zinc-700"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="pt-3 border-t border-zinc-100">
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-4 py-2.5 sm:py-3 rounded-xl font-bold text-xs transition-all duration-200 shadow-2xs hover:scale-[1.01] active:scale-95"
          >
            <GithubIcon />
            <span>Ver Repositório no GitHub</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
          </a>
        </div>
      </div>
    </div>
  );
};
