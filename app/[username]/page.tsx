import { DUMMY_LINKS, DUMMY_USER } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { UserCircle } from 'lucide-react';
import Link from 'next/link';

// mock params
export default function ProfilePage({ params }: { params: { username: string } }) {
  // In a real app, we would fetch the user and links by username
  const user = DUMMY_USER;
  const links = DUMMY_LINKS;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-16 px-4">
      <div className="w-full max-w-md flex flex-col items-center space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="h-24 w-24 bg-white rounded-full flex items-center justify-center shadow-sm">
             <UserCircle className="h-20 w-20 text-gray-300" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold">{user.displayName}</h1>
            <p className="text-gray-500">@{user.username}</p>
          </div>
        </div>

        <div className="w-full space-y-4 mt-8">
          {links.map((link) => (
            <Button
              key={link.id}
              variant="outline"
              className="w-full h-14 text-md bg-white hover:bg-gray-50 shadow-sm transition-all hover:scale-[1.02] flex items-center justify-center relative"
              asChild
            >
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.iconUrl && (
                  <img src={link.iconUrl} alt="" className="absolute left-4 w-6 h-6 rounded-sm" />
                )}
                {link.title}
              </a>
            </Button>
          ))}
        </div>

        <div className="pt-10">
           <Link href="/">
             <p className="text-sm text-gray-400 hover:text-gray-600 font-medium tracking-wide">
               Powered by MyLink
             </p>
           </Link>
        </div>
      </div>
    </div>
  );
}
