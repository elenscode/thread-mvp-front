import { Home, User, Edit } from 'lucide-react';
import { Button } from './ui/button';
import type { PageType } from '@/types';

interface HeaderProps {
  onCreatePost: () => void;
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export function Header({ onCreatePost, currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <h1 className="font-semibold text-xl">Threads Lite</h1>
          <nav className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className={`rounded-full ${currentPage === 'home' ? 'bg-gray-100' : ''}`}
              onClick={() => onNavigate('home')}
            >
              <Home className="size-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className={`rounded-full ${currentPage === 'profile' ? 'bg-gray-100' : ''}`}
              onClick={() => onNavigate('profile')}
            >
              <User className="size-5" />
            </Button>
          </nav>
        </div>
        <Button onClick={onCreatePost} size="sm" className="gap-2">
          <Edit className="size-4" />
          생성
        </Button>
      </div>
    </header>
  );
}