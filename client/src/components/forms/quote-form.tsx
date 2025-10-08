import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { insertQuoteSchema, type InsertQuote } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function QuoteForm() {
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState("");

  const form = useForm<InsertQuote>({
    resolver: zodResolver(insertQuoteSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const submitQuote = useMutation({
    mutationFn: async (data: InsertQuote) => {
      const response = await apiRequest("POST", "/api/quotes", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Quote Request Submitted",
        description: "Thank you! We'll contact you within 24 hours.",
      });
      form.reset();
      setSelectedService("");
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please check your details and try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertQuote) => {
    const formData = { ...data, service: selectedService };
    submitQuote.mutate(formData);
  };

  return (
    <div className="bg-muted/30 rounded-2xl p-8" data-testid="quote-form">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="firstName" className="text-sm font-semibold text-foreground mb-2">
              First Name *
            </Label>
            <Input
              id="firstName"
              {...form.register("firstName")}
              placeholder="John"
              className="w-full"
              data-testid="input-firstName"
            />
            {form.formState.errors.firstName && (
              <p className="text-destructive text-sm mt-1" data-testid="error-firstName">
                {form.formState.errors.firstName.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="lastName" className="text-sm font-semibold text-foreground mb-2">
              Last Name *
            </Label>
            <Input
              id="lastName"
              {...form.register("lastName")}
              placeholder="Doe"
              className="w-full"
              data-testid="input-lastName"
            />
            {form.formState.errors.lastName && (
              <p className="text-destructive text-sm mt-1" data-testid="error-lastName">
                {form.formState.errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="email" className="text-sm font-semibold text-foreground mb-2">
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            {...form.register("email")}
            placeholder="john@example.com"
            className="w-full"
            data-testid="input-email"
          />
          {form.formState.errors.email && (
            <p className="text-destructive text-sm mt-1" data-testid="error-email">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="phone" className="text-sm font-semibold text-foreground mb-2">
            Phone Number *
          </Label>
          <Input
            id="phone"
            type="tel"
            {...form.register("phone")}
            placeholder="+92 300 1234567"
            className="w-full"
            data-testid="input-phone"
          />
          {form.formState.errors.phone && (
            <p className="text-destructive text-sm mt-1" data-testid="error-phone">
              {form.formState.errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <Label className="text-sm font-semibold text-foreground mb-2">
            Service Interested In *
          </Label>
          <Select value={selectedService} onValueChange={setSelectedService}>
            <SelectTrigger className="w-full" data-testid="select-service">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pv-genset" data-testid="service-option-pv-genset">PV Genset Controller</SelectItem>
              <SelectItem value="bms" data-testid="service-option-bms">Battery Management System</SelectItem>
              <SelectItem value="cloud-om" data-testid="service-option-cloud-om">Cloud-Based O&M System</SelectItem>
              <SelectItem value="all-in-one" data-testid="service-option-all-in-one">All-in-One Li-ion Solution</SelectItem>
              <SelectItem value="thermal" data-testid="service-option-thermal">Thermal Imaging</SelectItem>
              <SelectItem value="monitoring" data-testid="service-option-monitoring">Solar Monitoring System</SelectItem>
            </SelectContent>
          </Select>
          {!selectedService && form.formState.isSubmitted && (
            <p className="text-destructive text-sm mt-1" data-testid="error-service">
              Please select a service
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="message" className="text-sm font-semibold text-foreground mb-2">
            Project Details
          </Label>
          <Textarea
            id="message"
            {...form.register("message")}
            rows={5}
            placeholder="Tell us about your project requirements..."
            className="w-full"
            data-testid="input-message"
          />
        </div>

        <Button 
          type="submit" 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 text-lg shadow-lg"
          disabled={submitQuote.isPending}
          data-testid="button-submit"
        >
          {submitQuote.isPending ? "Submitting..." : "Submit Request"}
        </Button>
      </form>
    </div>
  );
}
