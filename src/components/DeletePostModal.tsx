import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { AlertTriangle } from 'lucide-react';

interface DeletePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeletePostModal({ isOpen, onClose, onConfirm }: DeletePostModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-red-100">
              <AlertTriangle className="size-5 text-red-600" />
            </div>
            <DialogTitle>게시물 삭제</DialogTitle>
          </div>
        </DialogHeader>
        
        <div className="pt-4 pb-2">
          <p className="text-gray-600">
            이 게시물을 삭제하시겠습니까? 이 작업은 취소할 수 없습니다.
          </p>
        </div>
        
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={onClose}>
            취소
          </Button>
          <Button 
            onClick={handleConfirm}
            className="bg-red-600 hover:bg-red-700"
          >
            삭제
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
