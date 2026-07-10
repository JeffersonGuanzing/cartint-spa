/* eslint-disable */
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /**
   * Represents a time zone - a mapping between UTC and local time.
   * A time zone maps UTC instants to local times - or, equivalently, to the offset from UTC at any particular instant.
   *
   * Example: `Europe/Zurich`
   */
  DateTimeZone: { input: any; output: any; }
  /** The `Decimal` scalar type represents a decimal floating-point number. */
  Decimal: { input: any; output: any; }
  /**
   * Represents an instant on the global timeline, with nanosecond resolution.
   *
   * Allowed patterns:
   * - `YYYY-MM-DDThh:mm:ss.sssssssss±hh:mm`
   *
   * Examples:
   * - `2000-01-01T20:00:00.999999999Z`
   */
  Instant: { input: any; output: any; }
  /**
   * LocalDate represents a date within the calendar, with no reference to a particular time zone or time of day.
   *
   * Allowed patterns:
   * - `YYYY-MM-DD`
   *
   * Examples:
   * - `2000-01-01`
   */
  LocalDate: { input: any; output: any; }
  /**
   * LocalTime represents a time of day, with no reference to a particular calendar, time zone, or date.
   *
   * Allowed patterns:
   * - `hh:mm:ss.sssssssss`
   *
   * Examples:
   * - `20:00:00.999`
   */
  LocalTime: { input: any; output: any; }
  /** The `Long` scalar type represents non-fractional signed whole 64-bit numeric values. Long can represent values between -(2^63) and 2^63 - 1. */
  Long: { input: any; output: any; }
  UUID: { input: any; output: any; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any; }
};

/** Defines when a policy shall be executed. */
export enum ApplyPolicy {
  /** After the resolver was executed. */
  AfterResolver = 'AFTER_RESOLVER',
  /** Before the resolver was executed. */
  BeforeResolver = 'BEFORE_RESOLVER',
  /** The policy is applied in the validation step before the execution. */
  Validation = 'VALIDATION'
}

export type BookingDtoInput = {
  cancellation_reason?: InputMaybe<Scalars['String']['input']>;
  customer_id?: InputMaybe<Scalars['UUID']['input']>;
  deposit_amount?: InputMaybe<Scalars['Decimal']['input']>;
  employee_id?: InputMaybe<Scalars['UUID']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  latitude?: InputMaybe<Scalars['Decimal']['input']>;
  longitude: Scalars['Decimal']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  payment_status_id?: InputMaybe<Scalars['UUID']['input']>;
  service_date?: InputMaybe<Scalars['LocalDate']['input']>;
  service_location?: InputMaybe<Scalars['String']['input']>;
  service_time?: InputMaybe<Scalars['LocalTime']['input']>;
  status_id?: InputMaybe<Scalars['UUID']['input']>;
  total_amount?: InputMaybe<Scalars['Decimal']['input']>;
  vehicle_id?: InputMaybe<Scalars['UUID']['input']>;
};

/** A segment of a collection. */
export type BookingPaginatedCollectionSegment = {
  __typename?: 'BookingPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Bookings>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type BookingServicesDtoInput = {
  booking_id?: InputMaybe<Scalars['UUID']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  quantity?: InputMaybe<Scalars['Int']['input']>;
  service_id?: InputMaybe<Scalars['UUID']['input']>;
  subtotal?: InputMaybe<Scalars['Decimal']['input']>;
  unit_price?: InputMaybe<Scalars['Decimal']['input']>;
  vehicle_type_id?: InputMaybe<Scalars['UUID']['input']>;
};

/** A segment of a collection. */
export type BookingServicesPaginatedCollectionSegment = {
  __typename?: 'BookingServicesPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Booking_Services>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type BooleanOperationFilterInput = {
  eq?: InputMaybe<Scalars['Boolean']['input']>;
  neq?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CalendarSystemFilterInput = {
  and?: InputMaybe<Array<CalendarSystemFilterInput>>;
  eras?: InputMaybe<ListFilterInputTypeOfEraFilterInput>;
  id?: InputMaybe<StringOperationFilterInput>;
  maxYear?: InputMaybe<IntOperationFilterInput>;
  minYear?: InputMaybe<IntOperationFilterInput>;
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<CalendarSystemFilterInput>>;
};

/** Information about the offset pagination. */
export type CollectionSegmentInfo = {
  __typename?: 'CollectionSegmentInfo';
  /** Indicates whether more items exist following the set defined by the clients arguments. */
  hasNextPage: Scalars['Boolean']['output'];
  /** Indicates whether more items exist prior the set defined by the clients arguments. */
  hasPreviousPage: Scalars['Boolean']['output'];
};

export type ComparableNullableOfInstantOperationFilterInput = {
  eq?: InputMaybe<Scalars['Instant']['input']>;
  gt?: InputMaybe<Scalars['Instant']['input']>;
  gte?: InputMaybe<Scalars['Instant']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Instant']['input']>>>;
  lt?: InputMaybe<Scalars['Instant']['input']>;
  lte?: InputMaybe<Scalars['Instant']['input']>;
  neq?: InputMaybe<Scalars['Instant']['input']>;
  ngt?: InputMaybe<Scalars['Instant']['input']>;
  ngte?: InputMaybe<Scalars['Instant']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Instant']['input']>>>;
  nlt?: InputMaybe<Scalars['Instant']['input']>;
  nlte?: InputMaybe<Scalars['Instant']['input']>;
};

export type CustomersDtoInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  first_name?: InputMaybe<Scalars['String']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  last_name?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  postal_code?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type CustomersPaginatedCollectionSegment = {
  __typename?: 'CustomersPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Customers>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type DecimalOperationFilterInput = {
  eq?: InputMaybe<Scalars['Decimal']['input']>;
  gt?: InputMaybe<Scalars['Decimal']['input']>;
  gte?: InputMaybe<Scalars['Decimal']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Decimal']['input']>>>;
  lt?: InputMaybe<Scalars['Decimal']['input']>;
  lte?: InputMaybe<Scalars['Decimal']['input']>;
  neq?: InputMaybe<Scalars['Decimal']['input']>;
  ngt?: InputMaybe<Scalars['Decimal']['input']>;
  ngte?: InputMaybe<Scalars['Decimal']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Decimal']['input']>>>;
  nlt?: InputMaybe<Scalars['Decimal']['input']>;
  nlte?: InputMaybe<Scalars['Decimal']['input']>;
};

export type EmployeeDtoInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  first_name?: InputMaybe<Scalars['String']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  hire_date?: InputMaybe<Scalars['LocalDate']['input']>;
  hourly_rate?: InputMaybe<Scalars['Decimal']['input']>;
  last_name?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  role_id?: InputMaybe<Scalars['UUID']['input']>;
};

/** A segment of a collection. */
export type EmployeePaginatedCollectionSegment = {
  __typename?: 'EmployeePaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Employees>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type EmployeeSchedulesDtoInput = {
  employee_id?: InputMaybe<Scalars['UUID']['input']>;
  end_time?: InputMaybe<Scalars['LocalTime']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  is_available?: InputMaybe<Scalars['Boolean']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  start_time?: InputMaybe<Scalars['LocalTime']['input']>;
  work_date?: InputMaybe<Scalars['LocalDate']['input']>;
};

/** A segment of a collection. */
export type EmployeeSchedulesPaginatedCollectionSegment = {
  __typename?: 'EmployeeSchedulesPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Employee_Schedules>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type EraFilterInput = {
  and?: InputMaybe<Array<EraFilterInput>>;
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<EraFilterInput>>;
};

export type IntOperationFilterInput = {
  eq?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  neq?: InputMaybe<Scalars['Int']['input']>;
  ngt?: InputMaybe<Scalars['Int']['input']>;
  ngte?: InputMaybe<Scalars['Int']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  nlt?: InputMaybe<Scalars['Int']['input']>;
  nlte?: InputMaybe<Scalars['Int']['input']>;
};

export type InventoryDtoInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  item_name?: InputMaybe<Scalars['String']['input']>;
  item_type_id?: InputMaybe<Scalars['UUID']['input']>;
  last_restocked?: InputMaybe<Scalars['LocalDate']['input']>;
  quantity_in_stock?: InputMaybe<Scalars['Decimal']['input']>;
  reorder_level?: InputMaybe<Scalars['Decimal']['input']>;
  supplier?: InputMaybe<Scalars['String']['input']>;
  unit_cost?: InputMaybe<Scalars['Decimal']['input']>;
  unit_of_measure?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type InventoryPaginatedCollectionSegment = {
  __typename?: 'InventoryPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Inventory>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type InventoryUsageDtoInput = {
  booking_id?: InputMaybe<Scalars['UUID']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  inventory_id?: InputMaybe<Scalars['UUID']['input']>;
  quantity_used?: InputMaybe<Scalars['Decimal']['input']>;
  usage_date?: InputMaybe<Scalars['Instant']['input']>;
};

/** A segment of a collection. */
export type InventoryUsagePaginatedCollectionSegment = {
  __typename?: 'InventoryUsagePaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Inventory_Usage>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export enum IsoDayOfWeek {
  Friday = 'FRIDAY',
  Monday = 'MONDAY',
  None = 'NONE',
  Saturday = 'SATURDAY',
  Sunday = 'SUNDAY',
  Thursday = 'THURSDAY',
  Tuesday = 'TUESDAY',
  Wednesday = 'WEDNESDAY'
}

export type IsoDayOfWeekOperationFilterInput = {
  eq?: InputMaybe<IsoDayOfWeek>;
  in?: InputMaybe<Array<IsoDayOfWeek>>;
  neq?: InputMaybe<IsoDayOfWeek>;
  nin?: InputMaybe<Array<IsoDayOfWeek>>;
};

export type ItemTypeDtoInput = {
  guid?: InputMaybe<Scalars['UUID']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type ItemTypePaginatedCollectionSegment = {
  __typename?: 'ItemTypePaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Item_Type>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type ListFilterInputTypeOfEraFilterInput = {
  all?: InputMaybe<EraFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<EraFilterInput>;
  some?: InputMaybe<EraFilterInput>;
};

export type ListFilterInputTypeOfbooking_ServicesFilterInput = {
  all?: InputMaybe<Booking_ServicesFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<Booking_ServicesFilterInput>;
  some?: InputMaybe<Booking_ServicesFilterInput>;
};

export type ListFilterInputTypeOfbookingsFilterInput = {
  all?: InputMaybe<BookingsFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<BookingsFilterInput>;
  some?: InputMaybe<BookingsFilterInput>;
};

export type ListFilterInputTypeOfemployee_SchedulesFilterInput = {
  all?: InputMaybe<Employee_SchedulesFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<Employee_SchedulesFilterInput>;
  some?: InputMaybe<Employee_SchedulesFilterInput>;
};

export type ListFilterInputTypeOfemployeesFilterInput = {
  all?: InputMaybe<EmployeesFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<EmployeesFilterInput>;
  some?: InputMaybe<EmployeesFilterInput>;
};

export type ListFilterInputTypeOfinventoryFilterInput = {
  all?: InputMaybe<InventoryFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<InventoryFilterInput>;
  some?: InputMaybe<InventoryFilterInput>;
};

export type ListFilterInputTypeOfinventory_UsageFilterInput = {
  all?: InputMaybe<Inventory_UsageFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<Inventory_UsageFilterInput>;
  some?: InputMaybe<Inventory_UsageFilterInput>;
};

export type ListFilterInputTypeOfpaymentsFilterInput = {
  all?: InputMaybe<PaymentsFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<PaymentsFilterInput>;
  some?: InputMaybe<PaymentsFilterInput>;
};

export type ListFilterInputTypeOfreviewsFilterInput = {
  all?: InputMaybe<ReviewsFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<ReviewsFilterInput>;
  some?: InputMaybe<ReviewsFilterInput>;
};

export type ListFilterInputTypeOfservicesFilterInput = {
  all?: InputMaybe<ServicesFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<ServicesFilterInput>;
  some?: InputMaybe<ServicesFilterInput>;
};

export type ListFilterInputTypeOfvehiclesFilterInput = {
  all?: InputMaybe<VehiclesFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<VehiclesFilterInput>;
  some?: InputMaybe<VehiclesFilterInput>;
};

export type LocalDateFilterInput = {
  and?: InputMaybe<Array<LocalDateFilterInput>>;
  calendar?: InputMaybe<CalendarSystemFilterInput>;
  day?: InputMaybe<IntOperationFilterInput>;
  dayOfWeek?: InputMaybe<IsoDayOfWeekOperationFilterInput>;
  dayOfYear?: InputMaybe<IntOperationFilterInput>;
  era?: InputMaybe<EraFilterInput>;
  month?: InputMaybe<IntOperationFilterInput>;
  or?: InputMaybe<Array<LocalDateFilterInput>>;
  year?: InputMaybe<IntOperationFilterInput>;
  yearOfEra?: InputMaybe<IntOperationFilterInput>;
};

export type LocalTimeFilterInput = {
  and?: InputMaybe<Array<LocalTimeFilterInput>>;
  clockHourOfHalfDay?: InputMaybe<IntOperationFilterInput>;
  hour?: InputMaybe<IntOperationFilterInput>;
  millisecond?: InputMaybe<IntOperationFilterInput>;
  minute?: InputMaybe<IntOperationFilterInput>;
  nanosecondOfDay?: InputMaybe<LongOperationFilterInput>;
  nanosecondOfSecond?: InputMaybe<IntOperationFilterInput>;
  or?: InputMaybe<Array<LocalTimeFilterInput>>;
  second?: InputMaybe<IntOperationFilterInput>;
  tickOfDay?: InputMaybe<LongOperationFilterInput>;
  tickOfSecond?: InputMaybe<IntOperationFilterInput>;
};

export type LongOperationFilterInput = {
  eq?: InputMaybe<Scalars['Long']['input']>;
  gt?: InputMaybe<Scalars['Long']['input']>;
  gte?: InputMaybe<Scalars['Long']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  lt?: InputMaybe<Scalars['Long']['input']>;
  lte?: InputMaybe<Scalars['Long']['input']>;
  neq?: InputMaybe<Scalars['Long']['input']>;
  ngt?: InputMaybe<Scalars['Long']['input']>;
  ngte?: InputMaybe<Scalars['Long']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  nlt?: InputMaybe<Scalars['Long']['input']>;
  nlte?: InputMaybe<Scalars['Long']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createBooking: ResponseOfbookings;
  createBookingServices: ResponseOfbooking_Services;
  createCustomers: ResponseOfcustomers;
  createEmployee: ResponseOfemployees;
  createEmployeeSchedules: ResponseOfemployee_Schedules;
  createInventory: ResponseOfinventory;
  createInventoryUsage: ResponseOfinventory_Usage;
  createItemType: ResponseOfitem_Type;
  createPaymentMethod: ResponseOfpayment_Method;
  createPaymentStatus: ResponseOfpayment_Status;
  createPaymentType: ResponseOfpayment_Type;
  createPayments: ResponseOfpayments;
  createReviews: ResponseOfreviews;
  createRole: ResponseOfrole;
  createServiceCategories: ResponseOfservice_Categories;
  createServiceType: ResponseOfservice_Type;
  createServices: ResponseOfservices;
  createStatus: ResponseOfstatus;
  createVehicle: ResponseOfvehicles;
  createVehicleType: ResponseOfvehicle_Types;
  deleteBinType: ResponseOfrole;
  deleteBooking: ResponseOfbookings;
  deleteBookingServices: ResponseOfbooking_Services;
  deleteCustomers: ResponseOfcustomers;
  deleteEmployee: ResponseOfemployees;
  deleteEmployeeSchedules: ResponseOfemployee_Schedules;
  deleteInventory: ResponseOfinventory;
  deleteInventoryUsage: ResponseOfinventory_Usage;
  deleteItemType: ResponseOfitem_Type;
  deletePaymentMethod: ResponseOfpayment_Method;
  deletePaymentStatus: ResponseOfpayment_Status;
  deletePaymentType: ResponseOfpayment_Type;
  deletePayments: ResponseOfpayments;
  deleteReviews: ResponseOfreviews;
  deleteServiceCategories: ResponseOfservice_Categories;
  deleteServiceType: ResponseOfservice_Type;
  deleteServices: ResponseOfservices;
  deleteStatus: ResponseOfstatus;
  deleteVehicle: ResponseOfvehicles;
  deleteVehicleType: ResponseOfvehicle_Types;
  updateBinType: ResponseOfrole;
  updateBooking: ResponseOfbookings;
  updateBookingServices: ResponseOfbooking_Services;
  updateCustomers: ResponseOfcustomers;
  updateEmployee: ResponseOfemployees;
  updateEmployeeSchedules: ResponseOfemployee_Schedules;
  updateInventory: ResponseOfinventory;
  updateInventoryUsage: ResponseOfinventory_Usage;
  updateItemType: ResponseOfitem_Type;
  updatePaymentMethod: ResponseOfpayment_Method;
  updatePaymentStatus: ResponseOfpayment_Status;
  updatePaymentType: ResponseOfpayment_Type;
  updatePayments: ResponseOfpayments;
  updateReviews: ResponseOfreviews;
  updateServiceCategories: ResponseOfservice_Categories;
  updateServiceType: ResponseOfservice_Type;
  updateServices: ResponseOfservices;
  updateStatus: ResponseOfstatus;
  updateVehicle: ResponseOfvehicles;
  updateVehicleType: ResponseOfvehicle_Types;
};


export type MutationCreateBookingArgs = {
  input: BookingDtoInput;
};


export type MutationCreateBookingServicesArgs = {
  input: BookingServicesDtoInput;
};


export type MutationCreateCustomersArgs = {
  input: CustomersDtoInput;
};


export type MutationCreateEmployeeArgs = {
  input: EmployeeDtoInput;
};


export type MutationCreateEmployeeSchedulesArgs = {
  input: EmployeeSchedulesDtoInput;
};


export type MutationCreateInventoryArgs = {
  input: InventoryDtoInput;
};


export type MutationCreateInventoryUsageArgs = {
  input: InventoryUsageDtoInput;
};


export type MutationCreateItemTypeArgs = {
  input: ItemTypeDtoInput;
};


export type MutationCreatePaymentMethodArgs = {
  input: PaymentMethodDtoInput;
};


export type MutationCreatePaymentStatusArgs = {
  input: PaymentStatusDtoInput;
};


export type MutationCreatePaymentTypeArgs = {
  input: PaymentTypeDtoInput;
};


export type MutationCreatePaymentsArgs = {
  input: PaymentsDtoInput;
};


export type MutationCreateReviewsArgs = {
  input: ReviewsDtoInput;
};


export type MutationCreateRoleArgs = {
  input: RoleDtoInput;
};


export type MutationCreateServiceCategoriesArgs = {
  input: ServiceCategoriesDtoInput;
};


export type MutationCreateServiceTypeArgs = {
  input: ServiceTypeDtoInput;
};


export type MutationCreateServicesArgs = {
  input: ServicesDtoInput;
};


export type MutationCreateStatusArgs = {
  input: StatusDtoInput;
};


export type MutationCreateVehicleArgs = {
  input: VehicleDtoInput;
};


export type MutationCreateVehicleTypeArgs = {
  input: VehicleTypeDtoInput;
};


export type MutationDeleteBinTypeArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteBookingArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteBookingServicesArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteCustomersArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteEmployeeArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteEmployeeSchedulesArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteInventoryArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteInventoryUsageArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteItemTypeArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeletePaymentMethodArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeletePaymentStatusArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeletePaymentTypeArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeletePaymentsArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteReviewsArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteServiceCategoriesArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteServiceTypeArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteServicesArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteStatusArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteVehicleArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationDeleteVehicleTypeArgs = {
  guid: Scalars['UUID']['input'];
};


export type MutationUpdateBinTypeArgs = {
  input: RoleDtoInput;
};


export type MutationUpdateBookingArgs = {
  input: BookingDtoInput;
};


export type MutationUpdateBookingServicesArgs = {
  input: BookingServicesDtoInput;
};


export type MutationUpdateCustomersArgs = {
  input: CustomersDtoInput;
};


export type MutationUpdateEmployeeArgs = {
  input: EmployeeDtoInput;
};


export type MutationUpdateEmployeeSchedulesArgs = {
  input: EmployeeSchedulesDtoInput;
};


export type MutationUpdateInventoryArgs = {
  input: InventoryDtoInput;
};


export type MutationUpdateInventoryUsageArgs = {
  input: InventoryUsageDtoInput;
};


export type MutationUpdateItemTypeArgs = {
  input: ItemTypeDtoInput;
};


export type MutationUpdatePaymentMethodArgs = {
  input: PaymentMethodDtoInput;
};


export type MutationUpdatePaymentStatusArgs = {
  input: PaymentStatusDtoInput;
};


export type MutationUpdatePaymentTypeArgs = {
  input: PaymentTypeDtoInput;
};


export type MutationUpdatePaymentsArgs = {
  input: PaymentsDtoInput;
};


export type MutationUpdateReviewsArgs = {
  input: ReviewsDtoInput;
};


export type MutationUpdateServiceCategoriesArgs = {
  input: ServiceCategoriesDtoInput;
};


export type MutationUpdateServiceTypeArgs = {
  input: ServiceTypeDtoInput;
};


export type MutationUpdateServicesArgs = {
  input: ServicesDtoInput;
};


export type MutationUpdateStatusArgs = {
  input: StatusDtoInput;
};


export type MutationUpdateVehicleArgs = {
  input: VehicleDtoInput;
};


export type MutationUpdateVehicleTypeArgs = {
  input: VehicleTypeDtoInput;
};

export type PaymentMethodDtoInput = {
  guid?: InputMaybe<Scalars['UUID']['input']>;
  method?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type PaymentMethodPaginatedCollectionSegment = {
  __typename?: 'PaymentMethodPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Payment_Method>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type PaymentStatusDtoInput = {
  guid?: InputMaybe<Scalars['UUID']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type PaymentStatusPaginatedCollectionSegment = {
  __typename?: 'PaymentStatusPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Payment_Status>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type PaymentTypeDtoInput = {
  guid?: InputMaybe<Scalars['UUID']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type PaymentTypePaginatedCollectionSegment = {
  __typename?: 'PaymentTypePaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Payment_Type>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type PaymentsDtoInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  booking_id?: InputMaybe<Scalars['UUID']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  payment_method_id?: InputMaybe<Scalars['UUID']['input']>;
  payment_type_id?: InputMaybe<Scalars['UUID']['input']>;
  transaction_reference?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type PaymentsPaginatedCollectionSegment = {
  __typename?: 'PaymentsPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Payments>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type Query = {
  __typename?: 'Query';
  bookingAll: Array<Bookings>;
  bookingPaginated?: Maybe<BookingPaginatedCollectionSegment>;
  bookingServicesAll: Array<Booking_Services>;
  bookingServicesPaginated?: Maybe<BookingServicesPaginatedCollectionSegment>;
  bookingServicesSingle?: Maybe<Booking_Services>;
  bookingSingle?: Maybe<Bookings>;
  customersAll: Array<Customers>;
  customersPaginated?: Maybe<CustomersPaginatedCollectionSegment>;
  customersSingle?: Maybe<Customers>;
  employeeAll: Array<Employees>;
  employeePaginated?: Maybe<EmployeePaginatedCollectionSegment>;
  employeeSchedulesAll: Array<Employee_Schedules>;
  employeeSchedulesPaginated?: Maybe<EmployeeSchedulesPaginatedCollectionSegment>;
  employeeSchedulesSingle?: Maybe<Employee_Schedules>;
  employeeSingle?: Maybe<Employees>;
  inventoryAll: Array<Inventory>;
  inventoryPaginated?: Maybe<InventoryPaginatedCollectionSegment>;
  inventorySingle?: Maybe<Inventory>;
  inventoryUsageAll: Array<Inventory_Usage>;
  inventoryUsagePaginated?: Maybe<InventoryUsagePaginatedCollectionSegment>;
  inventoryUsageSingle?: Maybe<Inventory_Usage>;
  itemTypeAll: Array<Item_Type>;
  itemTypePaginated?: Maybe<ItemTypePaginatedCollectionSegment>;
  itemTypeSingle?: Maybe<Item_Type>;
  paymentMethodAll: Array<Payment_Method>;
  paymentMethodPaginated?: Maybe<PaymentMethodPaginatedCollectionSegment>;
  paymentMethodSingle?: Maybe<Payment_Method>;
  paymentStatusAll: Array<Payment_Status>;
  paymentStatusPaginated?: Maybe<PaymentStatusPaginatedCollectionSegment>;
  paymentStatusSingle?: Maybe<Payment_Status>;
  paymentTypeAll: Array<Payment_Type>;
  paymentTypePaginated?: Maybe<PaymentTypePaginatedCollectionSegment>;
  paymentTypeSingle?: Maybe<Payment_Type>;
  paymentsAll: Array<Payments>;
  paymentsPaginated?: Maybe<PaymentsPaginatedCollectionSegment>;
  paymentsSingle?: Maybe<Payments>;
  reviewsAll: Array<Reviews>;
  reviewsPaginated?: Maybe<ReviewsPaginatedCollectionSegment>;
  reviewsSingle?: Maybe<Reviews>;
  roleAll: Array<Role>;
  rolePaginated?: Maybe<RolePaginatedCollectionSegment>;
  roleSingle?: Maybe<Role>;
  serviceCategoriesAll: Array<Service_Categories>;
  serviceCategoriesPaginated?: Maybe<ServiceCategoriesPaginatedCollectionSegment>;
  serviceCategoriesSingle?: Maybe<Service_Categories>;
  serviceTypeAll: Array<Service_Type>;
  serviceTypePaginated?: Maybe<ServiceTypePaginatedCollectionSegment>;
  serviceTypeSingle?: Maybe<Service_Type>;
  servicesAll: Array<Services>;
  servicesPaginated?: Maybe<ServicesPaginatedCollectionSegment>;
  servicesSingle?: Maybe<Services>;
  statusAll: Array<Status>;
  statusPaginated?: Maybe<StatusPaginatedCollectionSegment>;
  statusSingle?: Maybe<Status>;
  vehicleAll: Array<Vehicles>;
  vehiclePaginated?: Maybe<VehiclePaginatedCollectionSegment>;
  vehicleSingle?: Maybe<Vehicles>;
  vehicleTypeAll: Array<Vehicle_Types>;
  vehicleTypePaginated?: Maybe<VehicleTypePaginatedCollectionSegment>;
  vehicleTypeSingle?: Maybe<Vehicle_Types>;
};


export type QueryBookingAllArgs = {
  order?: InputMaybe<Array<BookingsSortInput>>;
  where?: InputMaybe<BookingsFilterInput>;
};


export type QueryBookingPaginatedArgs = {
  order?: InputMaybe<Array<BookingsSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<BookingsFilterInput>;
};


export type QueryBookingServicesAllArgs = {
  order?: InputMaybe<Array<Booking_ServicesSortInput>>;
  where?: InputMaybe<Booking_ServicesFilterInput>;
};


export type QueryBookingServicesPaginatedArgs = {
  order?: InputMaybe<Array<Booking_ServicesSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Booking_ServicesFilterInput>;
};


export type QueryBookingServicesSingleArgs = {
  where?: InputMaybe<Booking_ServicesFilterInput>;
};


export type QueryBookingSingleArgs = {
  where?: InputMaybe<BookingsFilterInput>;
};


export type QueryCustomersAllArgs = {
  order?: InputMaybe<Array<CustomersSortInput>>;
  where?: InputMaybe<CustomersFilterInput>;
};


export type QueryCustomersPaginatedArgs = {
  order?: InputMaybe<Array<CustomersSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<CustomersFilterInput>;
};


export type QueryCustomersSingleArgs = {
  where?: InputMaybe<CustomersFilterInput>;
};


export type QueryEmployeeAllArgs = {
  order?: InputMaybe<Array<EmployeesSortInput>>;
  where?: InputMaybe<EmployeesFilterInput>;
};


export type QueryEmployeePaginatedArgs = {
  order?: InputMaybe<Array<EmployeesSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<EmployeesFilterInput>;
};


export type QueryEmployeeSchedulesAllArgs = {
  order?: InputMaybe<Array<Employee_SchedulesSortInput>>;
  where?: InputMaybe<Employee_SchedulesFilterInput>;
};


export type QueryEmployeeSchedulesPaginatedArgs = {
  order?: InputMaybe<Array<Employee_SchedulesSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Employee_SchedulesFilterInput>;
};


export type QueryEmployeeSchedulesSingleArgs = {
  where?: InputMaybe<Employee_SchedulesFilterInput>;
};


export type QueryEmployeeSingleArgs = {
  where?: InputMaybe<EmployeesFilterInput>;
};


export type QueryInventoryAllArgs = {
  order?: InputMaybe<Array<InventorySortInput>>;
  where?: InputMaybe<InventoryFilterInput>;
};


export type QueryInventoryPaginatedArgs = {
  order?: InputMaybe<Array<InventorySortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<InventoryFilterInput>;
};


export type QueryInventorySingleArgs = {
  where?: InputMaybe<InventoryFilterInput>;
};


export type QueryInventoryUsageAllArgs = {
  order?: InputMaybe<Array<Inventory_UsageSortInput>>;
  where?: InputMaybe<Inventory_UsageFilterInput>;
};


export type QueryInventoryUsagePaginatedArgs = {
  order?: InputMaybe<Array<Inventory_UsageSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Inventory_UsageFilterInput>;
};


export type QueryInventoryUsageSingleArgs = {
  where?: InputMaybe<Inventory_UsageFilterInput>;
};


export type QueryItemTypeAllArgs = {
  order?: InputMaybe<Array<Item_TypeSortInput>>;
  where?: InputMaybe<Item_TypeFilterInput>;
};


export type QueryItemTypePaginatedArgs = {
  order?: InputMaybe<Array<Item_TypeSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Item_TypeFilterInput>;
};


export type QueryItemTypeSingleArgs = {
  where?: InputMaybe<Item_TypeFilterInput>;
};


export type QueryPaymentMethodAllArgs = {
  order?: InputMaybe<Array<Payment_MethodSortInput>>;
  where?: InputMaybe<Payment_MethodFilterInput>;
};


export type QueryPaymentMethodPaginatedArgs = {
  order?: InputMaybe<Array<Payment_MethodSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Payment_MethodFilterInput>;
};


export type QueryPaymentMethodSingleArgs = {
  where?: InputMaybe<Payment_MethodFilterInput>;
};


export type QueryPaymentStatusAllArgs = {
  order?: InputMaybe<Array<Payment_StatusSortInput>>;
  where?: InputMaybe<Payment_StatusFilterInput>;
};


export type QueryPaymentStatusPaginatedArgs = {
  order?: InputMaybe<Array<Payment_StatusSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Payment_StatusFilterInput>;
};


export type QueryPaymentStatusSingleArgs = {
  where?: InputMaybe<Payment_StatusFilterInput>;
};


export type QueryPaymentTypeAllArgs = {
  order?: InputMaybe<Array<Payment_TypeSortInput>>;
  where?: InputMaybe<Payment_TypeFilterInput>;
};


export type QueryPaymentTypePaginatedArgs = {
  order?: InputMaybe<Array<Payment_TypeSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Payment_TypeFilterInput>;
};


export type QueryPaymentTypeSingleArgs = {
  where?: InputMaybe<Payment_TypeFilterInput>;
};


export type QueryPaymentsAllArgs = {
  order?: InputMaybe<Array<PaymentsSortInput>>;
  where?: InputMaybe<PaymentsFilterInput>;
};


export type QueryPaymentsPaginatedArgs = {
  order?: InputMaybe<Array<PaymentsSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<PaymentsFilterInput>;
};


export type QueryPaymentsSingleArgs = {
  where?: InputMaybe<PaymentsFilterInput>;
};


export type QueryReviewsAllArgs = {
  order?: InputMaybe<Array<ReviewsSortInput>>;
  where?: InputMaybe<ReviewsFilterInput>;
};


export type QueryReviewsPaginatedArgs = {
  order?: InputMaybe<Array<ReviewsSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<ReviewsFilterInput>;
};


export type QueryReviewsSingleArgs = {
  where?: InputMaybe<ReviewsFilterInput>;
};


export type QueryRoleAllArgs = {
  order?: InputMaybe<Array<RoleSortInput>>;
  where?: InputMaybe<RoleFilterInput>;
};


export type QueryRolePaginatedArgs = {
  order?: InputMaybe<Array<RoleSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<RoleFilterInput>;
};


export type QueryRoleSingleArgs = {
  where?: InputMaybe<RoleFilterInput>;
};


export type QueryServiceCategoriesAllArgs = {
  order?: InputMaybe<Array<Service_CategoriesSortInput>>;
  where?: InputMaybe<Service_CategoriesFilterInput>;
};


export type QueryServiceCategoriesPaginatedArgs = {
  order?: InputMaybe<Array<Service_CategoriesSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Service_CategoriesFilterInput>;
};


export type QueryServiceCategoriesSingleArgs = {
  where?: InputMaybe<Service_CategoriesFilterInput>;
};


export type QueryServiceTypeAllArgs = {
  order?: InputMaybe<Array<Service_TypeSortInput>>;
  where?: InputMaybe<Service_TypeFilterInput>;
};


export type QueryServiceTypePaginatedArgs = {
  order?: InputMaybe<Array<Service_TypeSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Service_TypeFilterInput>;
};


export type QueryServiceTypeSingleArgs = {
  where?: InputMaybe<Service_TypeFilterInput>;
};


export type QueryServicesAllArgs = {
  order?: InputMaybe<Array<ServicesSortInput>>;
  where?: InputMaybe<ServicesFilterInput>;
};


export type QueryServicesPaginatedArgs = {
  order?: InputMaybe<Array<ServicesSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<ServicesFilterInput>;
};


export type QueryServicesSingleArgs = {
  where?: InputMaybe<ServicesFilterInput>;
};


export type QueryStatusAllArgs = {
  order?: InputMaybe<Array<StatusSortInput>>;
  where?: InputMaybe<StatusFilterInput>;
};


export type QueryStatusPaginatedArgs = {
  order?: InputMaybe<Array<StatusSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<StatusFilterInput>;
};


export type QueryStatusSingleArgs = {
  where?: InputMaybe<StatusFilterInput>;
};


export type QueryVehicleAllArgs = {
  order?: InputMaybe<Array<VehiclesSortInput>>;
  where?: InputMaybe<VehiclesFilterInput>;
};


export type QueryVehiclePaginatedArgs = {
  order?: InputMaybe<Array<VehiclesSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<VehiclesFilterInput>;
};


export type QueryVehicleSingleArgs = {
  where?: InputMaybe<VehiclesFilterInput>;
};


export type QueryVehicleTypeAllArgs = {
  order?: InputMaybe<Array<Vehicle_TypesSortInput>>;
  where?: InputMaybe<Vehicle_TypesFilterInput>;
};


export type QueryVehicleTypePaginatedArgs = {
  order?: InputMaybe<Array<Vehicle_TypesSortInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Vehicle_TypesFilterInput>;
};


export type QueryVehicleTypeSingleArgs = {
  where?: InputMaybe<Vehicle_TypesFilterInput>;
};

export type ResponseOfbooking_Services = {
  __typename?: 'ResponseOfbooking_services';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Booking_Services>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfbookings = {
  __typename?: 'ResponseOfbookings';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Bookings>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfcustomers = {
  __typename?: 'ResponseOfcustomers';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Customers>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfemployee_Schedules = {
  __typename?: 'ResponseOfemployee_schedules';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Employee_Schedules>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfemployees = {
  __typename?: 'ResponseOfemployees';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Employees>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfinventory = {
  __typename?: 'ResponseOfinventory';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Inventory>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfinventory_Usage = {
  __typename?: 'ResponseOfinventory_usage';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Inventory_Usage>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfitem_Type = {
  __typename?: 'ResponseOfitem_type';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Item_Type>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfpayment_Method = {
  __typename?: 'ResponseOfpayment_method';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Payment_Method>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfpayment_Status = {
  __typename?: 'ResponseOfpayment_status';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Payment_Status>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfpayment_Type = {
  __typename?: 'ResponseOfpayment_type';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Payment_Type>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfpayments = {
  __typename?: 'ResponseOfpayments';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Payments>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfreviews = {
  __typename?: 'ResponseOfreviews';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Reviews>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfrole = {
  __typename?: 'ResponseOfrole';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Role>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfservice_Categories = {
  __typename?: 'ResponseOfservice_categories';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Service_Categories>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfservice_Type = {
  __typename?: 'ResponseOfservice_type';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Service_Type>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfservices = {
  __typename?: 'ResponseOfservices';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Services>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfstatus = {
  __typename?: 'ResponseOfstatus';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Status>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfvehicle_Types = {
  __typename?: 'ResponseOfvehicle_types';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Vehicle_Types>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ResponseOfvehicles = {
  __typename?: 'ResponseOfvehicles';
  _returnData: Scalars['Boolean']['output'];
  _rootTrace: Scalars['Boolean']['output'];
  _success: Scalars['Boolean']['output'];
  code: Scalars['Int']['output'];
  data?: Maybe<Vehicles>;
  label: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
  traces?: Maybe<Array<Scalars['String']['output']>>;
};

export type ReviewsDtoInput = {
  booking_id?: InputMaybe<Scalars['UUID']['input']>;
  comment?: InputMaybe<Scalars['String']['input']>;
  customer_id?: InputMaybe<Scalars['UUID']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  rating?: InputMaybe<Scalars['Int']['input']>;
};

/** A segment of a collection. */
export type ReviewsPaginatedCollectionSegment = {
  __typename?: 'ReviewsPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Reviews>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type RoleDtoInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type RolePaginatedCollectionSegment = {
  __typename?: 'RolePaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Role>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type ServiceCategoriesDtoInput = {
  created_at?: InputMaybe<Scalars['Instant']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type ServiceCategoriesPaginatedCollectionSegment = {
  __typename?: 'ServiceCategoriesPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Service_Categories>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type ServiceTypeDtoInput = {
  created_at?: InputMaybe<Scalars['Instant']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type ServiceTypePaginatedCollectionSegment = {
  __typename?: 'ServiceTypePaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Service_Type>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type ServicesDtoInput = {
  base_price?: InputMaybe<Scalars['Decimal']['input']>;
  category_id?: InputMaybe<Scalars['UUID']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  estimated_duration?: InputMaybe<Scalars['Int']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  service_type_id?: InputMaybe<Scalars['UUID']['input']>;
};

/** A segment of a collection. */
export type ServicesPaginatedCollectionSegment = {
  __typename?: 'ServicesPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Services>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export enum SortEnumType {
  Asc = 'ASC',
  Desc = 'DESC'
}

export type StatusDtoInput = {
  guid?: InputMaybe<Scalars['UUID']['input']>;
  status1?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type StatusPaginatedCollectionSegment = {
  __typename?: 'StatusPaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Status>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type StringOperationFilterInput = {
  and?: InputMaybe<Array<StringOperationFilterInput>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  ncontains?: InputMaybe<Scalars['String']['input']>;
  nendsWith?: InputMaybe<Scalars['String']['input']>;
  neq?: InputMaybe<Scalars['String']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  nstartsWith?: InputMaybe<Scalars['String']['input']>;
  or?: InputMaybe<Array<StringOperationFilterInput>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type UuidOperationFilterInput = {
  eq?: InputMaybe<Scalars['UUID']['input']>;
  gt?: InputMaybe<Scalars['UUID']['input']>;
  gte?: InputMaybe<Scalars['UUID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['UUID']['input']>>>;
  lt?: InputMaybe<Scalars['UUID']['input']>;
  lte?: InputMaybe<Scalars['UUID']['input']>;
  neq?: InputMaybe<Scalars['UUID']['input']>;
  ngt?: InputMaybe<Scalars['UUID']['input']>;
  ngte?: InputMaybe<Scalars['UUID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['UUID']['input']>>>;
  nlt?: InputMaybe<Scalars['UUID']['input']>;
  nlte?: InputMaybe<Scalars['UUID']['input']>;
};

export type VehicleDtoInput = {
  color?: InputMaybe<Scalars['String']['input']>;
  customer_id?: InputMaybe<Scalars['UUID']['input']>;
  guid?: InputMaybe<Scalars['UUID']['input']>;
  license_plate?: InputMaybe<Scalars['String']['input']>;
  make?: InputMaybe<Scalars['String']['input']>;
  model?: InputMaybe<Scalars['String']['input']>;
  vehicle_type_id?: InputMaybe<Scalars['UUID']['input']>;
  year?: InputMaybe<Scalars['Int']['input']>;
};

/** A segment of a collection. */
export type VehiclePaginatedCollectionSegment = {
  __typename?: 'VehiclePaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Vehicles>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type VehicleTypeDtoInput = {
  guid?: InputMaybe<Scalars['UUID']['input']>;
  price_multiplier?: InputMaybe<Scalars['Decimal']['input']>;
  type_name?: InputMaybe<Scalars['String']['input']>;
};

/** A segment of a collection. */
export type VehicleTypePaginatedCollectionSegment = {
  __typename?: 'VehicleTypePaginatedCollectionSegment';
  /** A flattened list of the items. */
  items?: Maybe<Array<Vehicle_Types>>;
  /** Information to aid in pagination. */
  pageInfo: CollectionSegmentInfo;
  totalCount: Scalars['Int']['output'];
};

export type Booking_Services = {
  __typename?: 'booking_services';
  booking?: Maybe<Bookings>;
  booking_id?: Maybe<Scalars['UUID']['output']>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  guid: Scalars['UUID']['output'];
  quantity?: Maybe<Scalars['Int']['output']>;
  service?: Maybe<Services>;
  service_id?: Maybe<Scalars['UUID']['output']>;
  subtotal: Scalars['Decimal']['output'];
  unit_price: Scalars['Decimal']['output'];
  vehicle_type?: Maybe<Vehicle_Types>;
  vehicle_type_id?: Maybe<Scalars['UUID']['output']>;
};

export type Booking_ServicesFilterInput = {
  and?: InputMaybe<Array<Booking_ServicesFilterInput>>;
  booking?: InputMaybe<BookingsFilterInput>;
  booking_id?: InputMaybe<UuidOperationFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  or?: InputMaybe<Array<Booking_ServicesFilterInput>>;
  quantity?: InputMaybe<IntOperationFilterInput>;
  service?: InputMaybe<ServicesFilterInput>;
  service_id?: InputMaybe<UuidOperationFilterInput>;
  subtotal?: InputMaybe<DecimalOperationFilterInput>;
  unit_price?: InputMaybe<DecimalOperationFilterInput>;
  vehicle_type?: InputMaybe<Vehicle_TypesFilterInput>;
  vehicle_type_id?: InputMaybe<UuidOperationFilterInput>;
};

export type Booking_ServicesSortInput = {
  booking?: InputMaybe<BookingsSortInput>;
  booking_id?: InputMaybe<SortEnumType>;
  created_at?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  quantity?: InputMaybe<SortEnumType>;
  service?: InputMaybe<ServicesSortInput>;
  service_id?: InputMaybe<SortEnumType>;
  subtotal?: InputMaybe<SortEnumType>;
  unit_price?: InputMaybe<SortEnumType>;
  vehicle_type?: InputMaybe<Vehicle_TypesSortInput>;
  vehicle_type_id?: InputMaybe<SortEnumType>;
};

export type Bookings = {
  __typename?: 'bookings';
  booking_services: Array<Booking_Services>;
  cancellation_reason?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  customer?: Maybe<Customers>;
  customer_id?: Maybe<Scalars['UUID']['output']>;
  deposit_amount?: Maybe<Scalars['Decimal']['output']>;
  employee?: Maybe<Employees>;
  employee_id?: Maybe<Scalars['UUID']['output']>;
  guid: Scalars['UUID']['output'];
  inventory_usage: Array<Inventory_Usage>;
  latitude?: Maybe<Scalars['Decimal']['output']>;
  longitude?: Maybe<Scalars['Decimal']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  payment_status?: Maybe<Payment_Status>;
  payment_status_id?: Maybe<Scalars['UUID']['output']>;
  payments: Array<Payments>;
  reviews: Array<Reviews>;
  service_date: Scalars['LocalDate']['output'];
  service_location?: Maybe<Scalars['String']['output']>;
  service_time: Scalars['LocalTime']['output'];
  status?: Maybe<Status>;
  status_id?: Maybe<Scalars['UUID']['output']>;
  total_amount?: Maybe<Scalars['Decimal']['output']>;
  updated_at?: Maybe<Scalars['Instant']['output']>;
  vehicle?: Maybe<Vehicles>;
  vehicle_id?: Maybe<Scalars['UUID']['output']>;
};

export type BookingsFilterInput = {
  and?: InputMaybe<Array<BookingsFilterInput>>;
  booking_services?: InputMaybe<ListFilterInputTypeOfbooking_ServicesFilterInput>;
  cancellation_reason?: InputMaybe<StringOperationFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  customer?: InputMaybe<CustomersFilterInput>;
  customer_id?: InputMaybe<UuidOperationFilterInput>;
  deposit_amount?: InputMaybe<DecimalOperationFilterInput>;
  employee?: InputMaybe<EmployeesFilterInput>;
  employee_id?: InputMaybe<UuidOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  inventory_usage?: InputMaybe<ListFilterInputTypeOfinventory_UsageFilterInput>;
  latitude?: InputMaybe<DecimalOperationFilterInput>;
  longitude?: InputMaybe<DecimalOperationFilterInput>;
  notes?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<BookingsFilterInput>>;
  payment_status?: InputMaybe<Payment_StatusFilterInput>;
  payment_status_id?: InputMaybe<UuidOperationFilterInput>;
  payments?: InputMaybe<ListFilterInputTypeOfpaymentsFilterInput>;
  reviews?: InputMaybe<ListFilterInputTypeOfreviewsFilterInput>;
  service_date?: InputMaybe<LocalDateFilterInput>;
  service_location?: InputMaybe<StringOperationFilterInput>;
  service_time?: InputMaybe<LocalTimeFilterInput>;
  status?: InputMaybe<StatusFilterInput>;
  status_id?: InputMaybe<UuidOperationFilterInput>;
  total_amount?: InputMaybe<DecimalOperationFilterInput>;
  updated_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  vehicle?: InputMaybe<VehiclesFilterInput>;
  vehicle_id?: InputMaybe<UuidOperationFilterInput>;
};

export type BookingsSortInput = {
  cancellation_reason?: InputMaybe<SortEnumType>;
  created_at?: InputMaybe<SortEnumType>;
  customer?: InputMaybe<CustomersSortInput>;
  customer_id?: InputMaybe<SortEnumType>;
  deposit_amount?: InputMaybe<SortEnumType>;
  employee?: InputMaybe<EmployeesSortInput>;
  employee_id?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  latitude?: InputMaybe<SortEnumType>;
  longitude?: InputMaybe<SortEnumType>;
  notes?: InputMaybe<SortEnumType>;
  payment_status?: InputMaybe<Payment_StatusSortInput>;
  payment_status_id?: InputMaybe<SortEnumType>;
  service_date?: InputMaybe<SortEnumType>;
  service_location?: InputMaybe<SortEnumType>;
  service_time?: InputMaybe<SortEnumType>;
  status?: InputMaybe<StatusSortInput>;
  status_id?: InputMaybe<SortEnumType>;
  total_amount?: InputMaybe<SortEnumType>;
  updated_at?: InputMaybe<SortEnumType>;
  vehicle?: InputMaybe<VehiclesSortInput>;
  vehicle_id?: InputMaybe<SortEnumType>;
};

export type Customers = {
  __typename?: 'customers';
  address?: Maybe<Scalars['String']['output']>;
  bookings: Array<Bookings>;
  city?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  email: Scalars['String']['output'];
  first_name: Scalars['String']['output'];
  guid: Scalars['UUID']['output'];
  last_name: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  postal_code?: Maybe<Scalars['String']['output']>;
  reviews: Array<Reviews>;
  updated_at?: Maybe<Scalars['Instant']['output']>;
  vehicles: Array<Vehicles>;
};

export type CustomersFilterInput = {
  address?: InputMaybe<StringOperationFilterInput>;
  and?: InputMaybe<Array<CustomersFilterInput>>;
  bookings?: InputMaybe<ListFilterInputTypeOfbookingsFilterInput>;
  city?: InputMaybe<StringOperationFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  email?: InputMaybe<StringOperationFilterInput>;
  first_name?: InputMaybe<StringOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  last_name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<CustomersFilterInput>>;
  phone?: InputMaybe<StringOperationFilterInput>;
  postal_code?: InputMaybe<StringOperationFilterInput>;
  reviews?: InputMaybe<ListFilterInputTypeOfreviewsFilterInput>;
  updated_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  vehicles?: InputMaybe<ListFilterInputTypeOfvehiclesFilterInput>;
};

export type CustomersSortInput = {
  address?: InputMaybe<SortEnumType>;
  city?: InputMaybe<SortEnumType>;
  created_at?: InputMaybe<SortEnumType>;
  email?: InputMaybe<SortEnumType>;
  first_name?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  last_name?: InputMaybe<SortEnumType>;
  phone?: InputMaybe<SortEnumType>;
  postal_code?: InputMaybe<SortEnumType>;
  updated_at?: InputMaybe<SortEnumType>;
};

export type Employee_Schedules = {
  __typename?: 'employee_schedules';
  created_at?: Maybe<Scalars['Instant']['output']>;
  employee?: Maybe<Employees>;
  employee_id?: Maybe<Scalars['UUID']['output']>;
  end_time: Scalars['LocalTime']['output'];
  guid: Scalars['UUID']['output'];
  is_available?: Maybe<Scalars['Boolean']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  start_time: Scalars['LocalTime']['output'];
  work_date: Scalars['LocalDate']['output'];
};

export type Employee_SchedulesFilterInput = {
  and?: InputMaybe<Array<Employee_SchedulesFilterInput>>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  employee?: InputMaybe<EmployeesFilterInput>;
  employee_id?: InputMaybe<UuidOperationFilterInput>;
  end_time?: InputMaybe<LocalTimeFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  is_available?: InputMaybe<BooleanOperationFilterInput>;
  notes?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<Employee_SchedulesFilterInput>>;
  start_time?: InputMaybe<LocalTimeFilterInput>;
  work_date?: InputMaybe<LocalDateFilterInput>;
};

export type Employee_SchedulesSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  employee?: InputMaybe<EmployeesSortInput>;
  employee_id?: InputMaybe<SortEnumType>;
  end_time?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  is_available?: InputMaybe<SortEnumType>;
  notes?: InputMaybe<SortEnumType>;
  start_time?: InputMaybe<SortEnumType>;
  work_date?: InputMaybe<SortEnumType>;
};

export type Employees = {
  __typename?: 'employees';
  bookings: Array<Bookings>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  email: Scalars['String']['output'];
  employee_schedules: Array<Employee_Schedules>;
  first_name: Scalars['String']['output'];
  guid: Scalars['UUID']['output'];
  hire_date: Scalars['LocalDate']['output'];
  hourly_rate?: Maybe<Scalars['Decimal']['output']>;
  is_active?: Maybe<Scalars['Boolean']['output']>;
  last_name: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  role?: Maybe<Role>;
  role_id?: Maybe<Scalars['UUID']['output']>;
  updated_at?: Maybe<Scalars['Instant']['output']>;
};

export type EmployeesFilterInput = {
  and?: InputMaybe<Array<EmployeesFilterInput>>;
  bookings?: InputMaybe<ListFilterInputTypeOfbookingsFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  email?: InputMaybe<StringOperationFilterInput>;
  employee_schedules?: InputMaybe<ListFilterInputTypeOfemployee_SchedulesFilterInput>;
  first_name?: InputMaybe<StringOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  hire_date?: InputMaybe<LocalDateFilterInput>;
  hourly_rate?: InputMaybe<DecimalOperationFilterInput>;
  is_active?: InputMaybe<BooleanOperationFilterInput>;
  last_name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<EmployeesFilterInput>>;
  phone?: InputMaybe<StringOperationFilterInput>;
  role?: InputMaybe<RoleFilterInput>;
  role_id?: InputMaybe<UuidOperationFilterInput>;
  updated_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
};

export type EmployeesSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  email?: InputMaybe<SortEnumType>;
  first_name?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  hire_date?: InputMaybe<SortEnumType>;
  hourly_rate?: InputMaybe<SortEnumType>;
  is_active?: InputMaybe<SortEnumType>;
  last_name?: InputMaybe<SortEnumType>;
  phone?: InputMaybe<SortEnumType>;
  role?: InputMaybe<RoleSortInput>;
  role_id?: InputMaybe<SortEnumType>;
  updated_at?: InputMaybe<SortEnumType>;
};

export type Inventory = {
  __typename?: 'inventory';
  created_at?: Maybe<Scalars['Instant']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  guid: Scalars['UUID']['output'];
  inventory_usage: Array<Inventory_Usage>;
  item_name: Scalars['String']['output'];
  item_type?: Maybe<Item_Type>;
  item_type_id?: Maybe<Scalars['UUID']['output']>;
  last_restocked?: Maybe<Scalars['LocalDate']['output']>;
  quantity_in_stock: Scalars['Decimal']['output'];
  reorder_level?: Maybe<Scalars['Decimal']['output']>;
  supplier?: Maybe<Scalars['String']['output']>;
  unit_cost?: Maybe<Scalars['Decimal']['output']>;
  unit_of_measure?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['Instant']['output']>;
};

export type InventoryFilterInput = {
  and?: InputMaybe<Array<InventoryFilterInput>>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  description?: InputMaybe<StringOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  inventory_usage?: InputMaybe<ListFilterInputTypeOfinventory_UsageFilterInput>;
  item_name?: InputMaybe<StringOperationFilterInput>;
  item_type?: InputMaybe<Item_TypeFilterInput>;
  item_type_id?: InputMaybe<UuidOperationFilterInput>;
  last_restocked?: InputMaybe<LocalDateFilterInput>;
  or?: InputMaybe<Array<InventoryFilterInput>>;
  quantity_in_stock?: InputMaybe<DecimalOperationFilterInput>;
  reorder_level?: InputMaybe<DecimalOperationFilterInput>;
  supplier?: InputMaybe<StringOperationFilterInput>;
  unit_cost?: InputMaybe<DecimalOperationFilterInput>;
  unit_of_measure?: InputMaybe<StringOperationFilterInput>;
  updated_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
};

export type InventorySortInput = {
  created_at?: InputMaybe<SortEnumType>;
  description?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  item_name?: InputMaybe<SortEnumType>;
  item_type?: InputMaybe<Item_TypeSortInput>;
  item_type_id?: InputMaybe<SortEnumType>;
  last_restocked?: InputMaybe<SortEnumType>;
  quantity_in_stock?: InputMaybe<SortEnumType>;
  reorder_level?: InputMaybe<SortEnumType>;
  supplier?: InputMaybe<SortEnumType>;
  unit_cost?: InputMaybe<SortEnumType>;
  unit_of_measure?: InputMaybe<SortEnumType>;
  updated_at?: InputMaybe<SortEnumType>;
};

export type Inventory_Usage = {
  __typename?: 'inventory_usage';
  booking?: Maybe<Bookings>;
  booking_id?: Maybe<Scalars['UUID']['output']>;
  guid: Scalars['UUID']['output'];
  inventory?: Maybe<Inventory>;
  inventory_id?: Maybe<Scalars['UUID']['output']>;
  quantity_used: Scalars['Decimal']['output'];
  usage_date?: Maybe<Scalars['Instant']['output']>;
};

export type Inventory_UsageFilterInput = {
  and?: InputMaybe<Array<Inventory_UsageFilterInput>>;
  booking?: InputMaybe<BookingsFilterInput>;
  booking_id?: InputMaybe<UuidOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  inventory?: InputMaybe<InventoryFilterInput>;
  inventory_id?: InputMaybe<UuidOperationFilterInput>;
  or?: InputMaybe<Array<Inventory_UsageFilterInput>>;
  quantity_used?: InputMaybe<DecimalOperationFilterInput>;
  usage_date?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
};

export type Inventory_UsageSortInput = {
  booking?: InputMaybe<BookingsSortInput>;
  booking_id?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  inventory?: InputMaybe<InventorySortInput>;
  inventory_id?: InputMaybe<SortEnumType>;
  quantity_used?: InputMaybe<SortEnumType>;
  usage_date?: InputMaybe<SortEnumType>;
};

export type Item_Type = {
  __typename?: 'item_type';
  created_at?: Maybe<Scalars['Instant']['output']>;
  guid: Scalars['UUID']['output'];
  inventory: Array<Inventory>;
  type: Scalars['String']['output'];
};

export type Item_TypeFilterInput = {
  and?: InputMaybe<Array<Item_TypeFilterInput>>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  inventory?: InputMaybe<ListFilterInputTypeOfinventoryFilterInput>;
  or?: InputMaybe<Array<Item_TypeFilterInput>>;
  type?: InputMaybe<StringOperationFilterInput>;
};

export type Item_TypeSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  type?: InputMaybe<SortEnumType>;
};

export type Payment_Method = {
  __typename?: 'payment_method';
  created_at?: Maybe<Scalars['Instant']['output']>;
  guid: Scalars['UUID']['output'];
  method: Scalars['String']['output'];
  payments: Array<Payments>;
};

export type Payment_MethodFilterInput = {
  and?: InputMaybe<Array<Payment_MethodFilterInput>>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  method?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<Payment_MethodFilterInput>>;
  payments?: InputMaybe<ListFilterInputTypeOfpaymentsFilterInput>;
};

export type Payment_MethodSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  method?: InputMaybe<SortEnumType>;
};

export type Payment_Status = {
  __typename?: 'payment_status';
  bookings: Array<Bookings>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  guid: Scalars['UUID']['output'];
  status: Scalars['String']['output'];
};

export type Payment_StatusFilterInput = {
  and?: InputMaybe<Array<Payment_StatusFilterInput>>;
  bookings?: InputMaybe<ListFilterInputTypeOfbookingsFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  or?: InputMaybe<Array<Payment_StatusFilterInput>>;
  status?: InputMaybe<StringOperationFilterInput>;
};

export type Payment_StatusSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  status?: InputMaybe<SortEnumType>;
};

export type Payment_Type = {
  __typename?: 'payment_type';
  created_at?: Maybe<Scalars['Instant']['output']>;
  guid: Scalars['UUID']['output'];
  payments: Array<Payments>;
  type: Scalars['String']['output'];
};

export type Payment_TypeFilterInput = {
  and?: InputMaybe<Array<Payment_TypeFilterInput>>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  or?: InputMaybe<Array<Payment_TypeFilterInput>>;
  payments?: InputMaybe<ListFilterInputTypeOfpaymentsFilterInput>;
  type?: InputMaybe<StringOperationFilterInput>;
};

export type Payment_TypeSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  type?: InputMaybe<SortEnumType>;
};

export type Payments = {
  __typename?: 'payments';
  amount: Scalars['Decimal']['output'];
  booking?: Maybe<Bookings>;
  booking_id?: Maybe<Scalars['UUID']['output']>;
  guid: Scalars['UUID']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  payment_date?: Maybe<Scalars['Instant']['output']>;
  payment_method?: Maybe<Payment_Method>;
  payment_method_id?: Maybe<Scalars['UUID']['output']>;
  payment_type?: Maybe<Payment_Type>;
  payment_type_id?: Maybe<Scalars['UUID']['output']>;
  transaction_reference?: Maybe<Scalars['String']['output']>;
};

export type PaymentsFilterInput = {
  amount?: InputMaybe<DecimalOperationFilterInput>;
  and?: InputMaybe<Array<PaymentsFilterInput>>;
  booking?: InputMaybe<BookingsFilterInput>;
  booking_id?: InputMaybe<UuidOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  notes?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<PaymentsFilterInput>>;
  payment_date?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  payment_method?: InputMaybe<Payment_MethodFilterInput>;
  payment_method_id?: InputMaybe<UuidOperationFilterInput>;
  payment_type?: InputMaybe<Payment_TypeFilterInput>;
  payment_type_id?: InputMaybe<UuidOperationFilterInput>;
  transaction_reference?: InputMaybe<StringOperationFilterInput>;
};

export type PaymentsSortInput = {
  amount?: InputMaybe<SortEnumType>;
  booking?: InputMaybe<BookingsSortInput>;
  booking_id?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  notes?: InputMaybe<SortEnumType>;
  payment_date?: InputMaybe<SortEnumType>;
  payment_method?: InputMaybe<Payment_MethodSortInput>;
  payment_method_id?: InputMaybe<SortEnumType>;
  payment_type?: InputMaybe<Payment_TypeSortInput>;
  payment_type_id?: InputMaybe<SortEnumType>;
  transaction_reference?: InputMaybe<SortEnumType>;
};

export type Reviews = {
  __typename?: 'reviews';
  booking?: Maybe<Bookings>;
  booking_id?: Maybe<Scalars['UUID']['output']>;
  comment?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  customer?: Maybe<Customers>;
  customer_id?: Maybe<Scalars['UUID']['output']>;
  guid: Scalars['UUID']['output'];
  rating: Scalars['Int']['output'];
};

export type ReviewsFilterInput = {
  and?: InputMaybe<Array<ReviewsFilterInput>>;
  booking?: InputMaybe<BookingsFilterInput>;
  booking_id?: InputMaybe<UuidOperationFilterInput>;
  comment?: InputMaybe<StringOperationFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  customer?: InputMaybe<CustomersFilterInput>;
  customer_id?: InputMaybe<UuidOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  or?: InputMaybe<Array<ReviewsFilterInput>>;
  rating?: InputMaybe<IntOperationFilterInput>;
};

export type ReviewsSortInput = {
  booking?: InputMaybe<BookingsSortInput>;
  booking_id?: InputMaybe<SortEnumType>;
  comment?: InputMaybe<SortEnumType>;
  created_at?: InputMaybe<SortEnumType>;
  customer?: InputMaybe<CustomersSortInput>;
  customer_id?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  rating?: InputMaybe<SortEnumType>;
};

export type Role = {
  __typename?: 'role';
  created_at?: Maybe<Scalars['Instant']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  employees: Array<Employees>;
  guid: Scalars['UUID']['output'];
  name: Scalars['String']['output'];
};

export type RoleFilterInput = {
  and?: InputMaybe<Array<RoleFilterInput>>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  description?: InputMaybe<StringOperationFilterInput>;
  employees?: InputMaybe<ListFilterInputTypeOfemployeesFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<RoleFilterInput>>;
};

export type RoleSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  description?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
};

export type Service_Categories = {
  __typename?: 'service_categories';
  _active?: Maybe<Scalars['Boolean']['output']>;
  _deleted?: Maybe<Scalars['Boolean']['output']>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  guid: Scalars['UUID']['output'];
  name: Scalars['String']['output'];
  services: Array<Services>;
};

export type Service_CategoriesFilterInput = {
  _active?: InputMaybe<BooleanOperationFilterInput>;
  _deleted?: InputMaybe<BooleanOperationFilterInput>;
  and?: InputMaybe<Array<Service_CategoriesFilterInput>>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  description?: InputMaybe<StringOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<Service_CategoriesFilterInput>>;
  services?: InputMaybe<ListFilterInputTypeOfservicesFilterInput>;
};

export type Service_CategoriesSortInput = {
  _active?: InputMaybe<SortEnumType>;
  _deleted?: InputMaybe<SortEnumType>;
  created_at?: InputMaybe<SortEnumType>;
  description?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
};

export type Service_Type = {
  __typename?: 'service_type';
  _active?: Maybe<Scalars['Boolean']['output']>;
  _deleted?: Maybe<Scalars['Boolean']['output']>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  guid: Scalars['UUID']['output'];
  name: Scalars['String']['output'];
  services: Array<Services>;
};

export type Service_TypeFilterInput = {
  _active?: InputMaybe<BooleanOperationFilterInput>;
  _deleted?: InputMaybe<BooleanOperationFilterInput>;
  and?: InputMaybe<Array<Service_TypeFilterInput>>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  description?: InputMaybe<StringOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<Service_TypeFilterInput>>;
  services?: InputMaybe<ListFilterInputTypeOfservicesFilterInput>;
};

export type Service_TypeSortInput = {
  _active?: InputMaybe<SortEnumType>;
  _deleted?: InputMaybe<SortEnumType>;
  created_at?: InputMaybe<SortEnumType>;
  description?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
};

export type Services = {
  __typename?: 'services';
  _active?: Maybe<Scalars['Boolean']['output']>;
  _deleted?: Maybe<Scalars['Boolean']['output']>;
  base_price: Scalars['Decimal']['output'];
  booking_services: Array<Booking_Services>;
  category?: Maybe<Service_Categories>;
  category_id?: Maybe<Scalars['UUID']['output']>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  estimated_duration: Scalars['Int']['output'];
  guid: Scalars['UUID']['output'];
  name: Scalars['String']['output'];
  service_type?: Maybe<Service_Type>;
  service_type_id?: Maybe<Scalars['UUID']['output']>;
  updated_at?: Maybe<Scalars['Instant']['output']>;
};

export type ServicesFilterInput = {
  _active?: InputMaybe<BooleanOperationFilterInput>;
  _deleted?: InputMaybe<BooleanOperationFilterInput>;
  and?: InputMaybe<Array<ServicesFilterInput>>;
  base_price?: InputMaybe<DecimalOperationFilterInput>;
  booking_services?: InputMaybe<ListFilterInputTypeOfbooking_ServicesFilterInput>;
  category?: InputMaybe<Service_CategoriesFilterInput>;
  category_id?: InputMaybe<UuidOperationFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  description?: InputMaybe<StringOperationFilterInput>;
  estimated_duration?: InputMaybe<IntOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ServicesFilterInput>>;
  service_type?: InputMaybe<Service_TypeFilterInput>;
  service_type_id?: InputMaybe<UuidOperationFilterInput>;
  updated_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
};

export type ServicesSortInput = {
  _active?: InputMaybe<SortEnumType>;
  _deleted?: InputMaybe<SortEnumType>;
  base_price?: InputMaybe<SortEnumType>;
  category?: InputMaybe<Service_CategoriesSortInput>;
  category_id?: InputMaybe<SortEnumType>;
  created_at?: InputMaybe<SortEnumType>;
  description?: InputMaybe<SortEnumType>;
  estimated_duration?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
  service_type?: InputMaybe<Service_TypeSortInput>;
  service_type_id?: InputMaybe<SortEnumType>;
  updated_at?: InputMaybe<SortEnumType>;
};

export type Status = {
  __typename?: 'status';
  bookings: Array<Bookings>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  guid: Scalars['UUID']['output'];
  status1: Scalars['String']['output'];
};

export type StatusFilterInput = {
  and?: InputMaybe<Array<StatusFilterInput>>;
  bookings?: InputMaybe<ListFilterInputTypeOfbookingsFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  or?: InputMaybe<Array<StatusFilterInput>>;
  status1?: InputMaybe<StringOperationFilterInput>;
};

export type StatusSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  status1?: InputMaybe<SortEnumType>;
};

export type Vehicle_Types = {
  __typename?: 'vehicle_types';
  booking_services: Array<Booking_Services>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  guid: Scalars['UUID']['output'];
  price_multiplier?: Maybe<Scalars['Decimal']['output']>;
  type_name: Scalars['String']['output'];
  vehicles: Array<Vehicles>;
};

export type Vehicle_TypesFilterInput = {
  and?: InputMaybe<Array<Vehicle_TypesFilterInput>>;
  booking_services?: InputMaybe<ListFilterInputTypeOfbooking_ServicesFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  or?: InputMaybe<Array<Vehicle_TypesFilterInput>>;
  price_multiplier?: InputMaybe<DecimalOperationFilterInput>;
  type_name?: InputMaybe<StringOperationFilterInput>;
  vehicles?: InputMaybe<ListFilterInputTypeOfvehiclesFilterInput>;
};

export type Vehicle_TypesSortInput = {
  created_at?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  price_multiplier?: InputMaybe<SortEnumType>;
  type_name?: InputMaybe<SortEnumType>;
};

export type Vehicles = {
  __typename?: 'vehicles';
  bookings?: Maybe<Array<Bookings>>;
  color?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['Instant']['output']>;
  customer?: Maybe<Customers>;
  customer_id?: Maybe<Scalars['UUID']['output']>;
  guid: Scalars['UUID']['output'];
  license_plate?: Maybe<Scalars['String']['output']>;
  make?: Maybe<Scalars['String']['output']>;
  model?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['Instant']['output']>;
  vehicle_type?: Maybe<Vehicle_Types>;
  vehicle_type_id?: Maybe<Scalars['UUID']['output']>;
  year?: Maybe<Scalars['Int']['output']>;
};

export type VehiclesFilterInput = {
  and?: InputMaybe<Array<VehiclesFilterInput>>;
  bookings?: InputMaybe<ListFilterInputTypeOfbookingsFilterInput>;
  color?: InputMaybe<StringOperationFilterInput>;
  created_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  customer?: InputMaybe<CustomersFilterInput>;
  customer_id?: InputMaybe<UuidOperationFilterInput>;
  guid?: InputMaybe<UuidOperationFilterInput>;
  license_plate?: InputMaybe<StringOperationFilterInput>;
  make?: InputMaybe<StringOperationFilterInput>;
  model?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<VehiclesFilterInput>>;
  updated_at?: InputMaybe<ComparableNullableOfInstantOperationFilterInput>;
  vehicle_type?: InputMaybe<Vehicle_TypesFilterInput>;
  vehicle_type_id?: InputMaybe<UuidOperationFilterInput>;
  year?: InputMaybe<IntOperationFilterInput>;
};

export type VehiclesSortInput = {
  color?: InputMaybe<SortEnumType>;
  created_at?: InputMaybe<SortEnumType>;
  customer?: InputMaybe<CustomersSortInput>;
  customer_id?: InputMaybe<SortEnumType>;
  guid?: InputMaybe<SortEnumType>;
  license_plate?: InputMaybe<SortEnumType>;
  make?: InputMaybe<SortEnumType>;
  model?: InputMaybe<SortEnumType>;
  updated_at?: InputMaybe<SortEnumType>;
  vehicle_type?: InputMaybe<Vehicle_TypesSortInput>;
  vehicle_type_id?: InputMaybe<SortEnumType>;
  year?: InputMaybe<SortEnumType>;
};

export class TypedDocumentString<TResult, TVariables>
  extends String
{
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

}
