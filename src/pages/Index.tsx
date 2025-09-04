import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Heart, IndianRupee, Zap, Users } from "lucide-react";
import qrCodeImage from "@/assets/qr-code.jpeg";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <ThemeToggle />


      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-1 gap-12 items-start">


            <div className="lg:sticky lg:top-8 border-none  ">
              <Card className="p-8 text-center shadow-card ">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Buy Me Kenesis
                  </h3>
                  <p className="text-lg text-success font-medium flex items-center justify-center gap-2">
                    <Heart className="w-5 h-5" />
                    You can start helping with just ₹1
                  </p>
                </div>

                <div className="mb-8">
                  <div className="inline-block p-4 bg-background rounded-2xl shadow-inner animate-pulse-glow">
                    <img
                      src={qrCodeImage}
                      alt="QR Code for Kenesis donations - Scan to contribute to our crowdfunding campaign"
                      className="w-48 h-48 mx-auto rounded-lg"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Scan the QR code with any UPI app to buy me Kenesis
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-center pb-4">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-success/10 px-4 py-2 text-lg font-bold text-success">
                      <IndianRupee className="h-5 w-5" />
                      <span>Total Contributions: ₹12,345</span>
                    </div>
                  </div>
                  <Button variant="donation" size="lg" className="w-full text-lg py-3 h-auto">
                    <IndianRupee className="w-5 h-5 mr-2" />
                    Buy Me Kenesis
                  </Button>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">₹1+</div>
                      <div className="text-xs text-muted-foreground">Minimum</div>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">₹100</div>
                      <div className="text-xs text-muted-foreground">Popular</div>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">₹1000</div>
                      <div className="text-xs text-muted-foreground">Supporter</div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Trust Indicators */}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  );
};

export default Index;
