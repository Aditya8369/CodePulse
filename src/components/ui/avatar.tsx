"use client";

import * as React from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface AvatarProps extends AvatarPrimitive.Root.Props {
  size?: "default" | "sm" | "lg";
  zoomOnHover?: boolean;
  tooltip?: string;
  status?: "online" | "offline" | "busy" | "away";
}

function Avatar({
  className,
  size = "default",
  zoomOnHover = false,
  tooltip,
  status,
  children,
  ...props
}: AvatarProps) {
  const avatarElement = (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      title={tooltip || props.title}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten transition-transform duration-200 ease-out will-change-transform",
        zoomOnHover && "hover:scale-115 hover:z-20 cursor-pointer shadow-md",
        className,
      )}
      {...props}
    >
      {children}
      {status && (
        <span
          data-slot="avatar-status"
          aria-label={`Status: ${status}`}
          className={cn(
            "absolute bottom-0 right-0 z-10 size-2.5 rounded-full ring-2 ring-background transition-colors duration-200",
            status === "online" && "bg-emerald-500",
            status === "busy" && "bg-rose-500",
            status === "away" && "bg-amber-500",
            status === "offline" && "bg-slate-400 dark:bg-slate-500",
          )}
        />
      )}
    </AvatarPrimitive.Root>
  );

  if (tooltip) {
    return (
      <Tooltip>
        <TooltipTrigger render={avatarElement} />
        <TooltipContent
          side="top"
          className="rounded-lg bg-popover text-popover-foreground border border-border px-2.5 py-1 text-xs font-medium shadow-xl animate-in fade-in-0 zoom-in-95"
        >
          {tooltip}
        </TooltipContent>
      </Tooltip>
    );
  }

  return avatarElement;
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-full object-cover",
        className,
      )}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-[10px] group-data-[size=sm]/avatar:leading-none font-medium select-none",
        className,
      )}
      {...props}
    />
  );
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:transition-transform *:data-[slot=avatar]:duration-200 *:data-[slot=avatar]:hover:scale-120 *:data-[slot=avatar]:hover:z-30 *:data-[slot=avatar]:cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 group-has-data-[size=sm]/avatar-group:text-[10px] [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className,
      )}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
};
export default Avatar;
