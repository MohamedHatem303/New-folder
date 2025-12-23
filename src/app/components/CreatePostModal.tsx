import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Image } from 'lucide-react';

interface CreatePostModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreatePostModal({ open, onOpenChange }: CreatePostModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create Post</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
            <div>
              <p className="font-semibold">John Doe</p>
              <p className="text-sm text-gray-500">Public</p>
            </div>
          </div>

          <Textarea
            placeholder="What's on your mind?"
            className="min-h-[150px] resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
          />

          <div className="border rounded-lg p-4 bg-gray-50">
            <Button variant="outline" className="w-full gap-2">
              <Image className="w-5 h-5" />
              Upload Image
            </Button>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => onOpenChange(false)}
            >
              Post
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
