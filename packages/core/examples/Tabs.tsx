import { Tabs, TabsContent, TabsList, TabsTrigger } from "@dem-ui/core";

// Uncontrolled. To control it, pass `value` and `onValueChange` instead of `defaultValue`.
export function ProductTabs() {
  return (
    <Tabs defaultValue="details">
      <TabsList>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
      </TabsList>
      <TabsContent value="details">Details of the product.</TabsContent>
      <TabsContent value="reviews">What customers say.</TabsContent>
    </Tabs>
  );
}
