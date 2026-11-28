const styles = {
  // Main content box width container
  boxWidth: "max-w-[1280px] mx-auto w-full",

  // Typography
  heading2:
    "font-poppins font-semibold xs:text-[48px] text-[32px] text-white xs:leading-[64px] leading-[44px] w-full",
  paragraph:
    "font-poppins font-normal text-dimWhite text-[16px] sm:text-[18px] leading-[28px] sm:leading-[30.8px]",

  // Flex helpers
  flexCenter: "flex justify-center items-center",
  flexStart: "flex justify-center items-start",
  flexEnd: "flex justify-center items-end",

  // Spacing
  paddingX: "sm:px-12 md:px-16 px-6",
  paddingY: "sm:py-16 py-10",
  padding: "sm:px-12 px-6 sm:py-12 py-8",

  marginX: "sm:mx-16 mx-6",
  marginY: "sm:my-14 my-8",
} as const;

export const layout = {
  section: `flex md:flex-row flex-col ${styles.paddingY}`,
  sectionReverse: `flex md:flex-row flex-col-reverse ${styles.paddingY}`,
  sectionImgReverse: `flex-1 flex ${styles.flexCenter} md:mr-10 mr-0 md:mt-0 mt-10 relative`,
  sectionImg: `flex-1 flex ${styles.flexCenter} relative`,
  sectionInfo: `flex-1 ${styles.flexStart} flex-col`,
} as const;

export default styles;
