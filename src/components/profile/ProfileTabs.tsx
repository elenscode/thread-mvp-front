import type { TabType } from '@/types';

interface ProfileTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function ProfileTabs({ activeTab, onTabChange }: ProfileTabsProps) {
  const tabs: { value: TabType; label: string }[] = [
    { value: 'posts', label: '게시물' },
    { value: 'comments', label: '댓글' },
  ];

  return (
    <div className="flex border-b">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onTabChange(tab.value)}
          className={`flex-1 py-4 text-center transition-colors ${
            activeTab === tab.value
              ? 'border-b-2 border-black font-semibold'
              : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
