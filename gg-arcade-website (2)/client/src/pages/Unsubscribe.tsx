import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { CheckCircle2, XCircle } from "lucide-react";

export default function Unsubscribe() {
  const [, setLocation] = useLocation();
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  const unsubscribeMutation = trpc.configurator.unsubscribe.useMutation({
    onSuccess: () => {
      setStatus('success');
    },
    onError: () => {
      setStatus('error');
    },
  });

  useEffect(() => {
    // Get session ID from URL query parameter
    const params = new URLSearchParams(window.location.search);
    const session = params.get('session');
    
    if (session) {
      const id = parseInt(session, 10);
      if (!isNaN(id)) {
        setSessionId(id);
        // Automatically unsubscribe
        unsubscribeMutation.mutate({ sessionId: id });
      } else {
        setStatus('error');
      }
    } else {
      setStatus('error');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-8 text-center">
        {status === 'loading' && (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <h1 className="text-2xl font-bold text-white mb-2">Processing...</h1>
            <p className="text-gray-400">Unsubscribing you from follow-up emails</p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">Successfully Unsubscribed</h1>
            <p className="text-gray-400 mb-6">
              You won't receive any more follow-up emails about your cabinet configuration.
            </p>
            <p className="text-gray-400 mb-6">
              If you change your mind or have questions, feel free to reach out:
            </p>
            <div className="text-purple-400 mb-6">
              <p>greg@arcadessistant.com</p>
              <p>(434) 202-4342</p>
            </div>
            <Button
              onClick={() => setLocation('/')}
              className="bg-purple-600 hover:bg-purple-700"
            >
              Return to Homepage
            </Button>
          </>
        )}

        {status === 'error' && (
          <>
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">Something Went Wrong</h1>
            <p className="text-gray-400 mb-6">
              We couldn't process your unsubscribe request. The link may be invalid or expired.
            </p>
            <p className="text-gray-400 mb-6">
              If you need help, please contact us directly:
            </p>
            <div className="text-purple-400 mb-6">
              <p>greg@arcadessistant.com</p>
              <p>(434) 202-4342</p>
            </div>
            <Button
              onClick={() => setLocation('/')}
              variant="outline"
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
            >
              Return to Homepage
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
