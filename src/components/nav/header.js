"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavComponent({ children }) {
  const { status } = useSession();
  const isAuthenticated = status === "authenticated";

  return (
    <>
      <Navbar
        shouldHideOnScroll
        isBordered
        maxWidth="full"
        classNames={{ base: "flex items-center justify-between px-6 py-4" }}
        className="bg-gradient-to-t from-violet-900 to-violet-500 border-b-4 border-slate-400 px-10 length-full"
      >
        <NavbarContent justify="right">
          <NavbarBrand
            as={Link}
            href="/"
            className="font-bold text-2xl text-black"
          >
            Event0
          </NavbarBrand>
        </NavbarContent>

        <NavbarContent as="div" justify="left">
          <Dropdown>
            <DropdownTrigger>
              <Button
                variant="bordered"
                className="text-black rounded-full border-2 border-white p-2"
              >
                Menu
              </Button>
            </DropdownTrigger>

            <DropdownMenu
              aria-label="Menu actions"
              variant="flat"
              className="flex flex-col"
              placement="bottom-right"
              classNames={{
                base: "bg-white border-1 rounded-2xl border-black p-2",
                list: "flex flex-col gap-1",
              }}
            >
              {!isAuthenticated && (
                <DropdownItem
                  key="login"
                  as={Link}
                  href="/register"
                  className="text-black"
                >
                  LogIn/SignUp
                </DropdownItem>
              )}

              {isAuthenticated && (
                <>
                  <DropdownItem
                    key="add_venue"
                    as={Link}
                    href="/dashboard/add_venue"
                    className="text-black"
                  >
                    Add Venue
                  </DropdownItem>
                  <DropdownItem
                    key="add_event"
                    as={Link}
                    href="/dashboard/add_event"
                    className="text-black"
                  >
                    Add Event
                  </DropdownItem>
                  <DropdownItem
                    key="logout"
                    className="text-black"

                  >
                    <Button
                      onPress={() => signOut(console.log("Button onPress triggered"), { callbackUrl: "/" })}
                      color="danger"
                      variant="solid"
                      size="sm"
                      className="w-full font-semibold"
                    >
                      Logout
                    </Button>
                  </DropdownItem>
                </>
              )}
            </DropdownMenu>
          </Dropdown>
        </NavbarContent>
      </Navbar>

      {children}
    </>
  );
}
